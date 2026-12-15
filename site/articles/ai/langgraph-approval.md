---
title: LangGraph 中断后，用户批准的是哪一版订单
date: 2026-10-20
tags: [Agent, LangGraph, HITL, Python]
series: Erpilot 开发实录
seriesOrder: 3
description: 把待审批调用写入检查点，再用草稿版本固定报价。即使批准已经送达，库存变化仍会阻止建单。
---

审批页展示的是草稿 v2。用户离开页面后，有人把数量改了，生成 v3。这时再点旧页面上的“批准”，系统应该执行哪一版？

在 Erpilot 里，两版都不能直接提交。用户没有看过 v3，而 v2 已经过时。要做出这个判断，运行时需要记住正在等哪次批准，业务库还要知道审批人当时看到的具体内容。

> 本文基于 2026-10-19 的 Erpilot 工作区快照。[随文清单](/erpilot/2026-10-19/manifest.json)列出源码、报告和 SHA-256 校验值。复现需使用对应版本的项目依赖。

## 一、把人的等待从工具执行里分出来

项目最初在工具 handler 外包了一层 `guarded()`：先调用审批门，放行后执行原 handler。写工具没有审批门就不能装配，这让执行条件落在代码里。

同步回调适合自动拒绝或脚本策略。真人交互则需要额外处理：如果等待决定的代码也包在工具超时里，用户尚未决定，调用就可能超时；随后重试又可能生成一次审批。

[ADR-0006](/erpilot/2026-10-19/docs/adr/0006-suspending-approval-events.md.txt)记录了手写循环阶段的改造。工具层发出 `ApprovalSuspended` 控制流信号，循环将其转译为待审批事件，等待发生在真正工具执行的超时保护之外。批准后执行续段，拒绝则返回未执行结果。

这使界面和 trace 能看到等待过程，但当时的 Future 和续段闭包仍在进程内。进程退出后，这些对象不能作为恢复依据。

因此，当前运行时进一步把等待改成 LangGraph 的持久化中断。它承接的是同一个业务约束：在有效批准到达前，不进入写 handler。

## 二、先保存调用，再进入中断

当前图按职责拆出 `model`、`prepare`、`reads`、`write`、`collect` 等节点。模型发出调用后，`prepare_tool_calls()` 先校验参数；对于写调用，再准备稳定的调用身份与审批元数据。

| 字段 | 用途 |
|---|---|
| `call_id` | 将工具请求、结果和界面时间线配对 |
| `pending_id` | 标识这次待处理审批，恢复决定必须与它匹配 |
| `client_token` | 将这次写请求与业务幂等记录关联 |
| `arguments` | 校验和规范化后的工具参数 |
| `tool_schema_version`、`arguments_fingerprint` | 核对恢复时的参数契约是否仍兼容 |
| `approval_created_at`、`approval_expires_at` | 保存原始审批期限，重载时不重新起算 |

这些值进入 graph state，再由后续写节点触发 `interrupt()`。checkpoint 中保存的是 JSON 可表示的数据；工具函数、数据库连接和回调由应用重建，不放进状态里。

写节点传给中断的载荷由以下函数构造。它完整摘自 `graph_approval.py`，包含所需导入：

```python
from copy import deepcopy

def make_approval_payload(call):
    return {
        "call_id": call["call_id"],
        "pending_id": call["pending_id"],
        "tool": call["name"],
        "risk": call["risk"],
        "arguments": deepcopy(call["arguments"]),
        "expires_at": call.get("approval_expires_at"),
    }
```

恢复时，`ResumeDecision` 校验决定，运行时检查 `pending_id`；写节点也会再次核对对应关系和期限。过期批准落为 `expired`，不调用写 handler。

LangGraph 的一个相关语义是：恢复中断会重新进入所在节点，中断之前的代码可能再次运行。这也是此实现把 token 和参数放在准备节点、写节点消费已保存值的理由。框架语义可对照[官方中断文档](https://docs.langchain.com/oss/python/langgraph/interrupts)，本项目的节点安排见[图实现](/erpilot/2026-10-19/packages/agent_core/src/agent_core/graph.py.txt)。

## 三、刷新页面后，从执行状态找回审批

恢复需要能找到原 checkpoint。Erpilot 将 session 映射到稳定的 checkpoint thread；API 使用 PostgreSQL 的 `AsyncPostgresSaver`。缺少数据库配置或连接失败时，API 拒绝启动，不自动改成内存存储。

这里有几个存储角色需要分清：

| 存储 | 保存内容 | 恢复时的作用 |
|---|---|---|
| PostgreSQL graph checkpoint | 图节点、调用参数、待审批中断与执行结果 | 决定图从哪里继续 |
| ERP SQLite | 草稿、操作预览、订单、库存和业务提交记录 | 核对批准对象与业务事实 |
| API RunStore SQLite | 历史会话和展示事件 | 恢复阅读与时间线 |

页面刷新后，前端先向 `GET /api/sessions/{session_id}/state` 取回状态。若仍有待审批项，用户作出决定后，页面通过 `POST /api/chat/approve/stream` 提交。普通中断可以走会话的 `resume/stream` 路由继续执行，这个入口不能代替审批。

如果用户刚点完批准就断网，本地只知道按钮被点过，无法确认服务端是否收到决定。重新连接时仍要以服务端返回的状态为准。

CLI、离线评测和演示使用显式装配的 `InMemorySaver`。它们验证的范围不能直接外推成 PostgreSQL 重启恢复；各条验收需要注明实际 saver 和运行环境。这个选择及存储分工记录在 [ADR-0009](/erpilot/2026-10-19/docs/adr/0009-langgraph-runtime.md.txt)。

## 四、批准参数之前，先固定业务对象

通用审批层保存工具参数，但原始 JSON 仍不一定方便人核对。用户需要看到客户、商品、报价以及库存影响，而且这些内容必须与提交依据一致。

订单流程因此先保存草稿。保存草稿不扣库存；每次修改生成新 `revision`，旧版本保留。用户提交时，调用绑定 `draft_id` 与指定版本，页面显示这份报价的内容。

这个版本引用解决了确认对象的歧义：审批期间即使有新草稿版本出现，执行也不能静默把旧批准替换成最新内容。当前版本不匹配时，业务层返回 `draft_changed`，需要重新读取并确认。

即使版本仍一致，也要在写事务里重新核对条件。提交逻辑检查草稿有效期、商品状态与名称、基础价、折扣结果以及库存快照。相关条件变化时返回 `quote_changed` 或 `stock_changed`；它不会悄悄按新价或新库存完成原批准。

举个例子，审批卡显示库存 100 件，准备购买 10 件。审批期间另一笔订单买走 1 件。虽然剩下的 99 件仍足够交付，`stock_before` 已与当前值不同，提交仍会返回 `stock_changed`。这会多一次确认，换来的是用户看到的库存影响与实际执行一致。保存草稿时并没有预留这 10 件。

取消订单和库存调整使用另一种固定对象：先保存不可变 `operation_id`，再审批这个引用。预览包括订单原状态与金额，或库存调整前后数量；事务内重新核对受影响事实。取消不执行退款，预览与结果需要如实表达这一能力范围。

对应实现分别在[订单草稿](/erpilot/2026-10-19/packages/erp_store/src/erp_store/drafts.py.txt)与[业务操作](/erpilot/2026-10-19/packages/erp_store/src/erp_store/operations.py.txt)。模型不负责传入可信 session 身份；宿主装配工具时绑定会话。

## 五、事件要说明处于哪个阶段

一次工具调用从请求到结果，会经过不同状态。前后端使用的事件语义是：

```text
tool_started：已收到工具调用请求
    ↓
approval_pending：等待决定
    ↓
approval_resolved：决定已回填
    ↓ 批准且执行检查通过
tool_executing：即将进入 handler
    ↓
tool_finished：已取得结果，还需解释业务成功、失败或拒绝
```

批准只说明允许尝试指定操作，业务复核仍可能失败；拒绝则返回未执行结果。界面需要区分这些阶段，不能把 `approval_resolved` 或已收到 HTTP 响应渲染成“订单已创建”。

当前协议由后端 `events.py` 编码，TypeScript 的 `protocol.ts` 镜像其类型；待审批事件可带 `expires_at`，结果还可以带业务展示数据。它沿用了首篇的事件消费方式，同时随审批与恢复增加了字段和事件，不能把迁移描述成所有协议都没有变化。

## 六、这条链路证明到哪里

相关测试覆盖了中断载荷、稳定 token、错误 pending、期限重载、拒绝与过期不执行，以及草稿变化后拒绝沿用批准。业务接口测试还核对版本、会话归属和执行后的数据库状态。

这些检查回答不同问题：中断测试检查执行状态能否恢复，业务测试检查确认对象是否一致，界面验证检查人能否看到和提交正确决定。单独展示一张审批卡片，不能替代其余证据。

这批测试限定在本机可信单用户、单 API 进程的环境中。会话绑定不是生产身份认证；进程内互斥也不是多 worker 执行租约。`batch_confirm` 是风险标签，当前文章不据此宣称已有合并多项操作的批量审批能力。直接调用开放写工具的原始 MCP Server，也不自动经过宿主审批。

还有一个独立问题：用户已经批准，业务库可能已经提交，但 graph 尚未保存结果。此时重新执行会不会重复扣库存？下一篇[幂等与崩溃对账](/articles/ai/idempotency-and-recovery)继续处理这个提交窗口。
