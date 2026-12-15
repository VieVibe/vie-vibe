---
title: DTO 和 Entity 什么时候拆开
date: 2026-08-10
tags: [springboot, design, DTO, JPA]
series: 个人网站开发实录
seriesOrder: 5
description: 一次访问只上报两个字段，入库要保存来源和时间，统计页却只看汇总。沿着三个数据形状，判断哪些字段应该由谁决定。
---

假设给统计表加一个字段，用来区分搜索引擎和直接访问。浏览器要跟着发新版请求吗？统计页需要知道每一条原始来源吗？在 Vie 的统计接口里，这两个问题的答案都是否定的。

## 写入时只接收浏览器知道的事

`POST /api/track` 的请求体可以很小。

```json
{
  "path": "/projects/glint",
  "referrer": "https://github.com/"
}
```

对应的 Java 入参只有一行。

```java
public record TrackRequest(String path, String referrer) {}
```

这个类型表达的是允许调用方提供哪些数据。至于 `path` 是否以斜杠开头、长度是否超过 512，实际检查发生在 `StatsService.track` 里。即使请求里附带一个自称可信的 `source`，业务代码也只会用 `SourceParser.parse(referrer)` 的计算结果。

## 存一行记录，读一组数字

| 数据经过的位置 | 类型 | 这一步要回答的问题 |
| --- | --- | --- |
| 浏览器上报 | `TrackRequest` | 打开了哪一页，从哪里来？ |
| JPA 持久化 | `PageView` | 何时记录，归到哪个来源，用什么标识去重？ |
| 统计页读取 | `Summary` | 今天有多少浏览，哪些页面最常被访问？ |

以这次 GitHub 跳转为例，服务端保留最多 512 个字符的来源文本，另存分类 `github`。汇总时，仓库按分类分组。页面拿到的是一个包含 `source` 和 `pv` 的 `SourceCount`，不需要下载每次跳转的完整地址或访客哈希。

## 用一次需求变化判断要不要拆

如果想在图表上补齐没有访问的日期，直接在组装 `Summary.trend` 时加上零值即可。把空白日期也写进 `page_view`，反而会让这些占位行被算进浏览量。

我通常先问两个问题。新增一个数据库列，是否应该自动改变接口？请求里出现某个字段，调用方是否有权决定它的值？只要有一处需要单独控制，就值得为那个边界定义类型。内部脚本如果只读写同一种结构，可以等到两端需求真正分开时再做这一步。
