<script setup lang="ts">
import { data as groups } from '../../../series.data'
import VieShell from './VieShell.vue'

function totalMinutes(posts: typeof groups[number]['posts']) {
  return posts.reduce((total, post) => total + post.readingTime, 0)
}

function latestDate(posts: typeof groups[number]['posts']) {
  return posts.map((post) => post.date.slice(0, 10)).sort().at(-1) ?? ''
}
</script>

<template>
  <VieShell path="series/" hint="collections">
    <p v-if="groups.length === 0" class="vie-empty">还没有系列文章，先到 <a href="/articles/">文章列表</a> 看看。</p>
    <section v-else class="series-index" aria-labelledby="series-index-title">
      <header class="series-index__header">
        <h2 id="series-index-title">从哪一组文章开始？</h2>
        <p>共 {{ groups.length }} 个系列，目录按建议阅读顺序排列。</p>
      </header>
      <ul class="series-collections">
        <li v-for="g in groups" :key="g.name">
          <a class="series-collection" :href="`/series/${encodeURIComponent(g.name)}`">
            <div class="series-collection__meta">
              <span>{{ g.posts.length }} 篇文章 · 约 {{ totalMinutes(g.posts) }} 分钟</span>
              <span aria-hidden="true">↗</span>
            </div>
            <h3>{{ g.name }}</h3>
            <p class="series-collection__desc">{{ g.description }}</p>
            <div class="series-collection__footer">
              <span>更新于 <time :datetime="latestDate(g.posts)">{{ latestDate(g.posts) }}</time></span>
              <span class="series-collection__action">阅读系列 <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </li>
      </ul>
    </section>
  </VieShell>
</template>
