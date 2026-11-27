---
title: JWT 解析器
titleTemplate: false
description: 在浏览器中解码 JWT Header 与 Payload，并检查标准 Claims 的时间状态。
aside: false
---

<script setup>
import ToolShell from '../.vitepress/theme/components/tools/ToolShell.vue'
import JwtParser from '../.vitepress/theme/components/tools/JwtParser.vue'
</script>

<ToolShell active="jwt" title="JWT 解析器" description="解码 Header 与 Payload，并检查标准 Claims 的时间状态。" eyebrow="Vie / tools / jwt">
  <JwtParser />
</ToolShell>
