<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { data as posts } from '../../../articles.data'
import { data as projects } from '../../../projects.data'
import { tools } from '../../../tools.registry'
import HomeFlyText from './HomeFlyText.vue'

const categoryLabels: Record<string, string> = {
  backend: '后端开发', frontend: '前端', devops: '部署运维',
  ai: 'AI 工程', meta: '建站', notes: '笔记',
}
const latestPosts = computed(() => posts.slice(0, 3))
const linkedProjects = projects.filter((project) => project.slug)
const featured = linkedProjects.find((project) => project.featured)
const orderedProjects = featured ? [featured, ...linkedProjects.filter((project) => project !== featured)] : linkedProjects
const previews = orderedProjects.flatMap((project) => {
  const cover = project.cover ?? project.coverPhoto
  return cover ? [{ project, cover }] : []
})
const activePreview = ref(0)
const homeContent = ref<HTMLElement>()
let revealObserver: IntersectionObserver | undefined

onMounted(() => {
  if (!homeContent.value || typeof IntersectionObserver === 'undefined') return

  revealObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
      const state = target.getAttribute('data-home-reveal')
      if (isIntersecting) {
        target.setAttribute('data-home-reveal', state ? 'visible' : 'steady')
      } else if (state === 'visible' || state === 'steady') {
        target.setAttribute('data-home-reveal', boundingClientRect.bottom <= (rootBounds?.top ?? 0) ? 'above' : 'below')
      }
    }
  }, { rootMargin: '-156px 0px -88px' })

  for (const target of homeContent.value.querySelectorAll('[data-home-reveal]')) {
    const { top, bottom } = target.getBoundingClientRect()
    // Queue only offscreen content so hydration doesn't hide text in view.
    if (top >= window.innerHeight || bottom <= 0) target.setAttribute('data-home-reveal', 'pending')
    revealObserver.observe(target)
  }
})

onBeforeUnmount(() => revealObserver?.disconnect())

function onPreviewKeydown(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const count = previews.length
  let next: number
  switch (event.key) {
    case 'ArrowLeft':
      next = (activePreview.value + count - 1) % count
      break
    case 'ArrowRight':
      next = (activePreview.value + 1) % count
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = count - 1
      break
    default:
      return
  }
  event.preventDefault()
  activePreview.value = next
  const tabList = event.currentTarget as HTMLElement
  nextTick(() => tabList.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus())
}
</script>

<template>
  <div class="dn-page">
    <div ref="homeContent" class="dn-home-content">
      <section id="selected-work" class="dn-hero" aria-labelledby="dn-title">
        <div class="dn-hero-copy">
          <h1 id="dn-title" aria-label="写清楚每一个技术决策"><span>写清楚每一个</span><span>技术决策</span></h1>
          <p class="dn-hero-intro">我是 Vie，全栈开发者。我在这里展示自己做的产品，记录背后的实现与取舍。</p>
          <div class="dn-hero-actions">
            <a class="dn-primary-btn" href="/projects">查看项目 <ArrowRight :size="19" aria-hidden="true" /></a>
            <a class="dn-text-link" href="/articles/">阅读文章 <ArrowRight :size="18" aria-hidden="true" /></a>
          </div>
        </div>
        <div v-if="previews.length" class="dn-hero-media">
          <div class="dn-preview-switch" role="tablist" aria-label="项目预览" @keydown="onPreviewKeydown">
            <button
              v-for="({ project }, index) in previews"
              :key="project.slug"
              :id="'home-preview-tab-' + project.slug"
              type="button"
              role="tab"
              :aria-selected="activePreview === index"
              :aria-controls="'home-preview-panel-' + project.slug"
              :tabindex="activePreview === index ? 0 : -1"
              @click="activePreview = index"
            >{{ project.name }}</button>
          </div>
          <div class="dn-preview-stage">
            <div
              v-for="({ project, cover }, index) in previews"
              :id="'home-preview-panel-' + project.slug"
              :key="project.slug"
              class="dn-preview-panel"
              role="tabpanel"
              :aria-labelledby="'home-preview-tab-' + project.slug"
              :inert="activePreview !== index"
              :aria-hidden="activePreview !== index"
            >
              <a class="dn-preview" :data-project="project.slug" :href="'/projects/' + project.slug" :aria-label="`项目介绍 ${project.name}`">
                <span class="dn-preview__visual">
                  <img
                    :src="cover.src"
                    :alt="cover.alt"
                    :width="cover.width"
                    :height="cover.height"
                    :loading="index === 0 ? undefined : 'lazy'"
                    :fetchpriority="index === 0 ? 'high' : undefined"
                  />
                </span>
                <span class="dn-preview__caption">
                  <span>{{ cover.caption }}</span>
                  <span>项目介绍 <ArrowRight :size="17" aria-hidden="true" /></span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <nav v-if="orderedProjects.length" class="dn-work-links" aria-label="项目介绍" data-home-reveal>
        <a
          v-for="project in orderedProjects"
          :key="project.slug"
          :href="'/projects/' + project.slug"
          :data-project="project.slug"
          class="dn-reveal-part dn-reveal-mask"
        >
          <span v-if="project.cover" class="dn-work-links__visual dn-reveal-part dn-reveal-mask">
            <img :src="project.cover.src" alt="" :width="project.cover.width" :height="project.cover.height" loading="lazy" decoding="async" />
          </span>
          <span class="dn-reveal-part"><HomeFlyText :text="project.name" /><small class="dn-reveal-part dn-reveal-mask">{{ project.cover?.caption }}</small></span>
          <ArrowRight :size="19" aria-hidden="true" />
        </a>
      </nav>

      <section class="dn-writing dn-section" aria-labelledby="latest-title">
        <div class="dn-section-head" data-home-reveal>
          <h2 id="latest-title" class="dn-reveal-part"><HomeFlyText text="最近文章" /></h2>
          <a class="dn-text-link dn-reveal-part dn-reveal-mask" href="/articles/">全部文章 <ArrowRight :size="18" aria-hidden="true" /></a>
        </div>
        <div v-if="latestPosts.length" class="dn-post-list">
          <a v-for="item in latestPosts" :key="item.url" :href="item.url" class="dn-post" data-home-reveal>
            <div class="dn-post-meta dn-reveal-part dn-reveal-mask"><time :datetime="item.date.slice(0, 10)">{{ item.date.slice(0, 10) }}</time><span>{{ categoryLabels[item.category] ?? item.category }} · {{ item.readingTime }} 分钟</span></div>
            <div class="dn-post-copy">
              <h3><HomeFlyText :text="item.title" /></h3>
              <p class="dn-reveal-part dn-reveal-mask">{{ item.description }}</p>
            </div>
            <ArrowRight class="dn-reveal-part dn-reveal-mask" :size="23" aria-hidden="true" />
          </a>
        </div>
        <p v-else class="vie-empty">暂无已发布文章。</p>
        <a class="dn-text-link dn-series-link" href="/series/">浏览系列文章 <ArrowRight :size="18" aria-hidden="true" /></a>
      </section>

      <section id="utilities" class="dn-utilities dn-section" aria-labelledby="tools-title" data-home-reveal>
        <div class="dn-tools-intro">
          <h2 id="tools-title" class="dn-reveal-part"><HomeFlyText text="开发工具" /></h2>
          <p class="dn-reveal-part dn-reveal-mask">在浏览器本地处理数据。</p>
          <a class="dn-text-link dn-reveal-part dn-reveal-mask" href="/tools">打开工具箱 <ArrowRight :size="18" aria-hidden="true" /></a>
        </div>
        <div class="dn-tool-list">
          <a v-for="tool in tools" :key="tool.href" :href="tool.href" class="dn-tool dn-reveal-part">
            <div><h3><HomeFlyText :text="tool.name" /></h3><p class="dn-reveal-part dn-reveal-mask">{{ tool.description }}</p></div>
            <ArrowRight class="dn-reveal-part dn-reveal-mask" :size="18" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>

  </div>
</template>
