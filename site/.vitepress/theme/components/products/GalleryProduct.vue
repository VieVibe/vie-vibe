<script setup lang="ts">
import { ArrowDown, ArrowLeft, ArrowRight, Maximize2, X } from '@lucide/vue'
import { computed, ref } from 'vue'
import type { Project } from '../../../../projects.source'

defineProps<{ project: Project }>()

const photos = [
  { src: 'gallery-coast.webp', title: '海岸来信', alt: '浪花拍打草坡下的海岸悬崖' },
  { src: 'gallery-forest.webp', title: '林间薄雾', alt: '薄雾漫过山谷里的树梢' },
  { src: 'gallery-lake.webp', title: '湖面微光', alt: '晨光照亮湖边的木栈桥' },
]
const active = ref(1)
const photo = computed(() => photos[active.value])
const photoTrigger = ref<HTMLButtonElement>()
const photoDialog = ref<HTMLDialogElement>()
let swipeStart: Touch | undefined
function finishSwipe(event: TouchEvent) {
  const start = swipeStart
  swipeStart = undefined
  if (!start || event.touches.length) return
  const end = event.changedTouches[0]
  const dx = end.clientX - start.clientX
  const dy = end.clientY - start.clientY
  if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(dy))) stepPhoto(dx < 0 ? 1 : -1)
}
function stepPhoto(step: number) {
  active.value = (active.value + step + photos.length) % photos.length
}
</script>

<template>
  <header id="overview" class="gallery-hero" tabindex="-1">
    <img class="gallery-hero__photo" src="/images/projects/gallery-coast.webp" alt="浪花拍打草坡下的海岸悬崖" width="1280" height="720" fetchpriority="high" />
    <div class="product-wrap gallery-hero__content">
      <h1>把一组照片<br />编成一本相册</h1>
      <p>哪张做封面，下一张看什么，都由你来排。把相册链接发给朋友，他们打开就能按你的顺序翻看。</p>
      <div class="product-actions">
        <a class="product-button" :href="project.demo" target="_blank" rel="noopener noreferrer">进入阳光明媚</a>
        <a class="product-text-link vp-raw" href="#experience">先看一组作品 <ArrowDown :size="16" aria-hidden="true" /></a>
      </div>
      <p class="gallery-hero__caption">《山海之间》 · 海岸来信</p>
    </div>
  </header>

  <section id="experience" class="gallery-exhibit product-section" tabindex="-1">
    <div class="product-wrap gallery-exhibit__grid">
      <div class="product-section-intro gallery-exhibit__intro">
        <h2>沿着海岸，走进山林</h2>
        <p>试着放大《山海之间》里的任意一张照片，用方向键或左右滑动翻看。在完整相册里，你还可以从缩略图跳到某一张，或进入“影像世界”，在环幕中看图。</p>
      </div>
      <figure
        class="gallery-exhibit__frame"
        aria-label="山海之间展览预览"
        @keydown.left.prevent="stepPhoto(-1)"
        @keydown.right.prevent="stepPhoto(1)"
      >
        <button
          ref="photoTrigger"
          type="button"
          class="gallery-exhibit__zoom"
          :aria-label="`放大照片：${photo.title}`"
          aria-haspopup="dialog"
          @click="photoDialog?.showModal()"
        >
          <img :key="photo.src" :src="'/images/projects/' + photo.src" :alt="photo.alt" width="1280" height="720" loading="lazy" decoding="async" />
          <span class="gallery-exhibit__zoom-icon" aria-hidden="true"><Maximize2 :size="19" /></span>
        </button>
        <figcaption>
          <p aria-live="polite"><span>{{ active + 1 }} / {{ photos.length }}</span><strong>{{ photo.title }}</strong></p>
          <div class="gallery-exhibit__controls">
            <button type="button" aria-label="上一幅作品" @click="stepPhoto(-1)"><ArrowLeft :size="20" aria-hidden="true" /></button>
            <button type="button" aria-label="下一幅作品" @click="stepPhoto(1)"><ArrowRight :size="20" aria-hidden="true" /></button>
          </div>
        </figcaption>
      </figure>
    </div>
    <dialog
      ref="photoDialog"
      class="gallery-photo-dialog"
      aria-label="《山海之间》照片预览"
      @click.self="photoDialog?.close()"
      @close="photoTrigger?.focus({ preventScroll: true })"
      @keydown.left.prevent="stepPhoto(-1)"
      @keydown.right.prevent="stepPhoto(1)"
    >
      <img :key="photo.src" class="gallery-photo-dialog__image"
        @touchstart.passive="swipeStart = $event.touches.length === 1 ? $event.touches[0] : undefined"
        @touchend.passive="finishSwipe" @touchcancel="swipeStart = undefined" :src="'/images/projects/' + photo.src" :alt="photo.alt" width="1280" height="720" loading="lazy" decoding="async" />
      <div class="gallery-photo-dialog__bar">
        <p aria-live="polite"><span>{{ active + 1 }} / {{ photos.length }}</span><strong>{{ photo.title }}</strong></p>
        <div class="gallery-exhibit__controls">
          <button type="button" aria-label="上一幅作品" @click="stepPhoto(-1)"><ArrowLeft :size="20" aria-hidden="true" /></button>
          <button type="button" aria-label="下一幅作品" @click="stepPhoto(1)"><ArrowRight :size="20" aria-hidden="true" /></button>
          <button type="button" aria-label="关闭照片预览" autofocus @click="photoDialog?.close()"><X :size="20" aria-hidden="true" /></button>
        </div>
      </div>
    </dialog>
  </section>

  <section id="capabilities" class="product-section gallery-style">
    <div class="product-wrap gallery-style__grid">
      <div class="product-section-intro">
        <h2>给海岸换一种色调</h2>
        <p>试试琥珀胶片的暖色颗粒，或用月光银盐把海浪变成黑白。16 种风格都能调节强度，调回零就能看到原片。</p>
      </div>
      <figure data-motion-media>
        <a class="product-image-link" href="/images/projects/generated/gallery-styles.webp" target="_blank" rel="noopener noreferrer" aria-label="放大查看照片风格示意图">
          <img src="/images/projects/generated/gallery-styles.webp" alt="四种海岸照片风格的 AI 生成示意图" width="1536" height="1024" loading="lazy" decoding="async" />
        </a>
        <figcaption>画面风格 · AI 生成示意</figcaption>
      </figure>
    </div>
  </section>

  <section id="architecture" class="gallery-workspace product-section" tabindex="-1">
    <div class="product-wrap">
      <div class="product-section-intro">
        <h2>并排选封面，预览后分享</h2>
        <p>几张连拍难以取舍时，把它们并排放大，对比同一处细节，再选一张做封面。排好顺序后，先从访客视角预览。发布时可以给链接设密码和有效期、决定是否允许下载，也可以生成二维码海报。</p>
      </div>
      <figure data-motion-media>
        <a class="product-image-link" href="/images/projects/generated/gallery-workspace.webp" target="_blank" rel="noopener noreferrer" aria-label="放大查看创作工作区示意图">
          <img src="/images/projects/generated/gallery-workspace.webp" alt="相册创作工作区的 AI 生成示意图，展示照片整理与分享面板" width="1672" height="940" loading="lazy" decoding="async" />
        </a>
        <figcaption>创作工作区 · AI 生成示意</figcaption>
      </figure>
    </div>
  </section>

  <section id="validation" class="product-close">
    <div class="product-wrap product-close__inner">
      <h2>创建你的第一本相册</h2>
      <a class="product-button" :href="project.demo" target="_blank" rel="noopener noreferrer">打开创作工作区</a>
    </div>
  </section>
</template>
