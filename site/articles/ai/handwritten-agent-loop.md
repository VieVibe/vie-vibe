---
title: 手写 Agent Loop，怎样把一次提问拆成多步查询
date: 2026-09-30
tags: [Agent, LLM, Python, asyncio]
series: Erpilot 开发实录
seriesOrder: 1
description: 用一笔订单串起流式输出、并发查库存和报价，再从一次中断的运行记录里找出最慢的一步。
---

“订单 123 里买了什么？还有货吗？报个价。”

这个问题有一个先后顺序。得先从订单里找到商品，才能去查它的库存和价格。后两个查询彼此独立，可以一起发出。最后还要把结果交给模型，组织成一句给顾客的答复。

Erpilot 早期的演示用三轮模型请求完成了这个任务。第一轮查订单，第二轮同时发出两次工具调用，第三轮生成回复。下面用 [2026 年 9 月的 Python 实现](https://github.com/VieVibe/Erpilot/tree/c5fca79/packages/agent_core/src/agent_core)拆开看这三轮。后来的审批流程已迁到 [LangGraph](/articles/ai/langgraph-approval)。

## 一、把模型的流式输出还原成事件

界面希望尽早显示文字，工具却必须等参数完整才能执行。假设库存查询的参数分两次到达，第一段是 `{"sku":`，第二段是 `"A1001"}`。逐段解析 JSON 会把合法请求当成错误。

这一版的 `stream_chat()` 把 SDK 的返回分成三种事件。

| 事件 | 收到后做什么 |
| --- | --- |
| `TextDelta` | 转发给界面，同时拼接本轮文本 |
| `ToolCall` | 收集已经拼好的调用，等待本轮结束 |
| `StreamEnd` | 结束本轮生成，记录能取得的用量 |

当一轮里有两个调用时，参数片段可能交错到达。客户端按 `index` 分组，在各自的组内拼接参数。完整调用带有自己的 `id`，稍后会用它把结果送回正确的位置。

## 二、一次生成结束，任务可能还没结束

收到 `StreamEnd` 之后，循环先检查模型有没有提出工具调用。没有调用就交付回答。有调用则把请求和结果追加到历史里，开始下一轮。

下面截取自 [AgentLoop.run](https://github.com/VieVibe/Erpilot/blob/c5fca79/packages/agent_core/src/agent_core/loop.py)。阅读时可以先看 `if not calls`，再往下找 `outcomes` 怎样存放结果。

```python
async def run(
    self, messages: list[ChatCompletionMessageParam]
) -> AsyncIterator[AgentEvent]:
    """跑一轮 agent 循环，逐个产出 AgentEvent。

    中间产生的 assistant / tool 消息会**就地追加**进传入的 messages；
    历史超过 ContextPolicy 预算时也会**就地裁剪**——需要完整历史做展示/
    追溯的场景，调用方自行留存副本。
    """
    schemas = [t.openai_schema() for t in self._tools.values()] or None
    total_usage: Usage | None = None
    for step in range(1, self._config.max_steps + 1):
        t0 = time.perf_counter()
        yield StepStarted(step=step)
        compress_messages(messages, self._config.context)
        parts: list[str] = []
        calls: list[ToolCall] = []
        step_usage: Usage | None = None
        async for event in self._client.stream_chat(messages, tools=schemas):
            match event:
                case TextDelta(text=text):
                    parts.append(text)
                    yield event
                case ToolCall() as call:
                    calls.append(call)
                case StreamEnd(usage=usage):
                    step_usage = usage
        total_usage = _merge_usage(total_usage, step_usage)
        yield StepEnd(
            step=step,
            usage=step_usage,
            duration_ms=round((time.perf_counter() - t0) * 1000, 1),
        )

        if not calls:  # 本步不含工具调用，即最终回答
            messages.append({"role": "assistant", "content": "".join(parts)})
            yield LoopEnd(steps=step, usage=total_usage, completed=True)
            return

        messages.append(_assistant_toolcall_message("".join(parts), calls))
        # 本轮所有工具调用并行执行：Started 按调用顺序产出，Finished 按**完成
        # 顺序**产出（asyncio.as_completed），结果消息按调用顺序回填历史
        for call in calls:
            yield ToolCallStarted(call=call)
        outcomes: list[tuple[str, bool]] = [("", True)] * len(calls)
        pending = [self._execute_indexed(i, c) for i, c in enumerate(calls)]
        for done in asyncio.as_completed(pending):
            index, content, ok = await done
            outcomes[index] = (content, ok)
            yield ToolCallFinished(
                call_id=calls[index].id, name=calls[index].name, content=content, ok=ok
            )
        for call, (content, _ok) in zip(calls, outcomes, strict=True):
            messages.append(
                {"role": "tool", "tool_call_id": call.id, "content": content}
            )
    yield LoopEnd(steps=self._config.max_steps, usage=total_usage, completed=False)
```

`StepEnd` 记录一轮生成结束，`LoopEnd` 记录整个任务结束。第一轮查到订单后，前端可以展示这次调用的进度，但此时库存和价格都还没查。

工具定义由 Pydantic 参数模型生成，执行前再用参数模型校验。工具描述帮助模型选择调用，真正约束参数的是执行前的检查。

## 三、两种错误需要两种处理

如果模型把商品编号填进了数量字段，反复提交相同参数不会有新结果。初版将 `validation` 和 `unknown_tool` 直接返回模型，给它一次修改参数或重选工具的机会。对 `timeout` 和 `execution` 则按配置有限重试，仍然失败时返回结构化错误。例如一次超时可以这样表示。

```json
{"error": {"type": "timeout", "message": "工具执行超时（>30s，已重试 1 次）"}}
```

工具等待有超时限制，整次任务另有 `max_steps`。如果模型始终在请求工具，循环最终返回 `completed=False`。上层据此可以告诉用户任务尚未完成。

这套早期策略用于查询。换成扣库存，超时可能发生在事务已经提交之后。直接照搬自动重试会有重复扣减的风险，后来的实现增加了[幂等记录和结果核对](/articles/ai/idempotency-and-recovery)。

## 四、报价先回来，库存还在查

假设模型依次请求库存和报价，报价先返回。`asyncio.as_completed` 允许界面先显示报价已完成，同时让库存保持等待状态。代码用三个位置保存不同的顺序。

- `ToolCallStarted` 按模型请求顺序发出，先库存，后报价。
- `ToolCallFinished` 按实际完成顺序发出，用 `call_id` 更新对应的界面记录。
- `outcomes[index]` 把结果放回原位。写入消息历史时，每个 `tool_call_id` 都指向原调用。

这里有两种节省时间的机会。模型在同一轮提出两个请求，可以少等一轮生成。程序并发执行两个查询，只能缩短工具等待时间。要判断哪一处值得优化，需要分别计时。

## 五、裁剪历史时保留完整的工具交换

一条带 `tool_calls` 的助手消息后面，可能跟着好几条结果。如果只保留最后几条消息，下一轮就可能看到一份找不到原调用的报价。

初版先缩短过长的单条工具结果，保留头尾。总量仍超过预算时，再从最早的用户轮次开始删除，连同该轮的助手请求和工具响应一起移走。系统消息和近期对话保留，另加一条说明，提醒模型较早的历史已省略。

这个做法能保住调用关系，却可能把长订单中间的商品裁掉。后来做[多轮上下文实验](/articles/ai/context-and-multi-turn-state)时，我专门测试了模型还能否找到指定行。

## 六、一次慢请求留下了什么

当时的本地记录器把运行、轮次和工具事件逐行写进 JSONL，遇到异常先记录 `run_error`，再向上抛出。单机排查时，能按运行编号回放过程就足够了。选择本地文件的考虑见 [ADR-0003](https://github.com/VieVibe/Erpilot/blob/c5fca79/docs/adr/0003-local-jsonl-trace-first.md)。

下面是 9 月 30 日另一次查询的回放节选。这次只问订单和库存，运行中途被我手动停止。

```
== run b3f76f57cf40 · glm-5.3-flash · 2026-09-30T10:13:38 ==
[用户] 订单 123 里买了什么？现在还有货吗？
--- 第 1 轮 ---
（266261ms · in 332 / out 121 tok · ≈¥0.0001）
[工具✓] get_order_status({"order_id":"123"}) → {"status": "待发货", ...}（5ms）
--- 第 2 轮 ---
（68289ms · in 390 / out 34 tok · ≈¥0.0000）
```

第一轮生成耗时约 266 秒，订单工具只用了 5 毫秒。即使把工具耗时降到零，用户也几乎感觉不到差别。这个记录能定位这一次的等待发生在哪里，没有足够的数据推算平时的响应速度。

## 七、什么情况下需要换运行时

命令行、FastAPI 的 SSE 接口和 React 页面都能消费这条事件流。它们可以展示查询进度，也能回放过去发生了什么。可一旦需要人来批准订单，就出现了新的问题。

假如审批人第二天才回来，服务已经重启，哪一份参数还允许执行？重新播放一遍事件，无法判断订单有没有提交。为此，Erpilot 后来把等待与恢复交给 LangGraph，把提交结果留在业务库里核对。

在引入审批之前，先要让模型查到可信的订单数据。下一篇用一个[找不到订单的 MCP 请求](/articles/ai/mcp-server-tool-contracts)说明工具该怎样返回错误。
