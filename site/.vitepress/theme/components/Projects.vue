<script setup lang="ts">
import { computed } from 'vue'
import { data as projects } from '../../../projects.data'
import ProjectSpotlight from './ProjectSpotlight.vue'

const featured = computed(() => projects.find((project) => project.featured) ?? projects[0])
const others = computed(() => projects.filter((project) => project !== featured.value))
</script>

<template>
  <div class="vie-projects vie-project-index">
    <header class="vie-project-index__heading">
      <h1>项目</h1>
      <p>翻一组照片，试试拼音搜索，或走一遍订单审批。每个项目都附有源码和开发日志。</p>
    </header>

    <div v-if="featured" class="vie-project-index__grid">
      <ProjectSpotlight :project="featured" featured />
      <ProjectSpotlight v-for="project in others" :key="project.slug ?? project.name" :project="project" />
    </div>
    <p v-else class="vie-empty">项目正在整理中。</p>
  </div>
</template>
