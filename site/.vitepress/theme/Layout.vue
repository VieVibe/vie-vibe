<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData, useRoute } from 'vitepress'
import { computed, onMounted, ref, watch } from 'vue'
import ReadingNav from './components/ReadingNav.vue'
import SeriesNav from './components/SeriesNav.vue'
import VieWordmark from './components/VieWordmark.vue'
import VieGlobalNav from './components/VieGlobalNav.vue'
import VieFooter from './components/VieFooter.vue'
import { sendTrack } from './track'
import { data as posts } from '../../articles.data'

const { Layout } = DefaultTheme
const { frontmatter, page } = useData()
const route = useRoute()
// Scoped to one app instance so SSR requests and browser tabs stay independent.
const visited = new Set([route.path])
const firstVisit = ref(true)

const isStandaloneProject = computed(() => frontmatter.value.standaloneProject === true)
const isHome = computed(() => route.path === '/' || route.path === '/index.html')
const isHub = computed(() => route.path === '/articles/' || route.path === '/projects' || route.path === '/tools' || route.path.startsWith('/tools/'))
const isTools = computed(() => route.path === '/tools' || route.path.startsWith('/tools/'))
const isPost = computed(() => Boolean(frontmatter.value.date))

function trackGlassRim(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
  const control = event.target.closest<HTMLElement>('[data-glass-rim]')
  if (!control) return

  const { left, top, width, height } = control.getBoundingClientRect()
  const x = Math.round((event.clientX - left) / width * 100)
  const y = Math.round((event.clientY - top) / height * 100)
  control.style.setProperty('--glass-pointer', `${x}% ${y}%`)
}

const CATEGORY_LABELS: Record<string, string> = {
  backend: '后端开发',
  frontend: '前端',
  devops: '部署运维',
  ai: 'AI 工程',
  meta: '建站',
  notes: '笔记',
}

const postCategorySlug = computed(() => {
  // Posts live at articles/<category>/<slug>.md; root-level pages have none.
  const parts = page.value.relativePath.split('/')
  return parts[0] === 'articles' && parts.length >= 3 ? parts[1] : ''
})
const postCategory = computed(() => CATEGORY_LABELS[postCategorySlug.value] ?? '')

const postTags = computed(() => {
  const tags = frontmatter.value.tags
  return Array.isArray(tags) ? tags.slice(0, 6) : []
})

const currentPost = computed(() => posts.find((post) => post.url === route.path.replace(/\.html$/, '').replace(/\/$/, '')))
const wordCount = computed(() => currentPost.value?.wordCount ?? 0)
const readingTime = computed(() => currentPost.value?.readingTime ?? 0)

const postDate = computed(() => {
  const raw = frontmatter.value.date
  if (!raw) return ''
  const date = new Date(raw)
  return Number.isNaN(+date) ? String(raw) : date.toISOString().slice(0, 10)
})

onMounted(() => {
  sendTrack()
  watch(() => route.path, (path) => {
    firstVisit.value = !visited.has(path)
    visited.add(path)
    sendTrack()
  })
})
</script>

<template>
  <div class="vie-app" :class="{ 'vie-first-visit': firstVisit }" @pointermove.passive="trackGlassRim">
    <Content v-if="isStandaloneProject" />
    <Layout v-else
      :class="['vie-vibe', isHome && 'vie-page-home', isHub && 'vie-page-hub', isTools && 'vie-page-tools', isPost && 'vie-page-post']"
    >
    <template #layout-top>
      <VieGlobalNav>
        <ReadingNav v-if="isPost" :key="route.path" />
      </VieGlobalNav>
    </template>
    <template #nav-bar-title-before>
      <!-- span variant: the default theme already wraps this slot in its own
           title <a>, and nested <a> breaks both HTML parsing and hydration -->
      <VieWordmark size="nav" />
    </template>

    <template #doc-before>
      <div v-if="frontmatter.date" :key="route.path" class="post-head">
        <p class="post-kicker">
          <span v-if="postCategory" class="post-kicker__cat">{{ postCategory }}</span>
          <a v-if="frontmatter.series" class="post-kicker__series" :href="'/series/' + encodeURIComponent(frontmatter.series)">{{ frontmatter.series }}</a>
        </p>
        <h1 id="post-title" class="post-title">{{ frontmatter.title }}</h1>
        <p v-if="frontmatter.description" class="post-lede">{{ frontmatter.description }}</p>
        <p class="post-meta">
          <time class="vie-mono" :datetime="postDate">{{ postDate }}</time>
          <template v-if="readingTime">
            <span class="post-meta__dot" aria-hidden="true">·</span>
            <span class="vie-mono">约 {{ readingTime }} 分钟</span>
            <span class="post-meta__dot vie-mono" aria-hidden="true">·</span>
            <span class="vie-mono">{{ wordCount }} 字</span>
          </template>
          <span v-for="tag in postTags" :key="tag" class="post-tag vie-mono"># {{ tag }}</span>
        </p>
      </div>
    </template>
    <template #doc-after>
      <div v-if="isPost" class="post-end">
        <SeriesNav v-if="frontmatter.series" />
        <a class="post-end__link" :href="postCategory ? `/articles/#${postCategorySlug}` : '/articles/'">
          {{ postCategory ? `更多「${postCategory}」文章` : '浏览全部文章' }}
          <ArrowRight :size="17" aria-hidden="true" />
        </a>
      </div>
    </template>
    <template #layout-bottom>
      <VieFooter />
    </template>
  </Layout>
  </div>
</template>
