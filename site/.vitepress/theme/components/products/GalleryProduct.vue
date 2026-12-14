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
      <h1>把照片，<br />整理成一本相册</h1>
      <p>选好封面和照片顺序，再分享给朋友。访客打开链接就能从封面开始浏览，也可以进入空间漫游。</p>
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
        <h2>从封面读到最后一张</h2>
        <p>沿相册顺序浏览，点击照片即可放大并继续翻看。访客也可进入空间漫游，欣赏创作者选用的潮汐、折廊、照片龙等编排。</p>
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
        <h2>同一张照片，<br />不同的展览气氛</h2>
        <p>从琥珀胶片到月光银盐，16 种画面风格都可以调节强度。原片独立保存，随时可以换一种表达。</p>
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
        <h2>整理相册，预览后再发布</h2>
        <p>在工作区批量上传原片、选择封面和调整顺序，需要时再布置空间展览。发布后可分享受控链接，或制作带访问二维码的海报。</p>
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
      <h2>从第一张照片开始</h2>
      <a class="product-button" :href="project.demo" target="_blank" rel="noopener noreferrer">打开创作工作区</a>
    </div>
  </section>
</template>
