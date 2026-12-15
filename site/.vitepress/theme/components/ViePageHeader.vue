<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  path: string
  hint?: string
}>()

const title = computed(() => {
  if (props.path.startsWith('articles')) return '文章'
  if (props.path.startsWith('projects')) return '项目'
  if (props.path.startsWith('series')) return props.path === 'series/' ? '系列' : '系列文章'
  if (props.path.startsWith('tools')) return '工具'
  if (props.path.startsWith('stats')) return '访问统计'
  return props.path
})

const subtitle = computed(() => {
  if (props.path.startsWith('articles')) return '从网站的构建与发布，到 Agent 的审批、恢复和评测。'
  if (props.path.startsWith('projects'))
    return '不追求数量，记录真正做完、跑通并持续迭代的产品。'
  if (props.path.startsWith('series')) return '沿着一个项目的开发过程，看看前一次选择怎样影响下一步。'
  if (props.path.startsWith('stats')) return '站点数据的私有观察台'
  return props.hint ?? 'Vie 技术笔记'
})
</script>

<template>
  <header class="vie-page-header">
    <nav class="vie-page-crumb" aria-label="面包屑导航">
      <a href="/" aria-label="Vie 首页">Vie</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ title }}</span>
    </nav>
    <h1>{{ title }}</h1>
    <p>{{ subtitle }}</p>
  </header>
</template>
