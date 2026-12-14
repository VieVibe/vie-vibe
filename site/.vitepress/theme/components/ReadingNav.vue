<script setup lang="ts">
import { ArrowUp, List, X } from '@lucide/vue'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

const trigger = ref<HTMLButtonElement>()
const sheet = ref<HTMLDialogElement>()
const line = ref<HTMLElement>()
const percent = ref(0)
const current = ref('')
const links = ref<{ id: string; title: string }[]>([])
let article: HTMLElement | null = null
let headings: HTMLElement[] = []
let offsets: number[] = []
let range = 1
let frame = 0
let observer: ResizeObserver | undefined

function update() {
  frame = 0
  if (sheet.value?.open) return
  const y = Math.max(0, window.scrollY)
  const progress = Math.min(1, y / range)
  if (line.value) line.value.style.transform = 'scaleX(' + progress + ')'
  percent.value = Math.round(progress * 100)
  let index = offsets.length - 1
  while (index >= 0 && offsets[index] > y + 160) index--
  current.value = links.value[index]?.id ?? ''
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

// Scroll frames use cached document coordinates, including for long articles.
function measure() {
  if (!article || sheet.value?.open) return
  const y = window.scrollY
  range = Math.max(1, article.getBoundingClientRect().bottom + y - window.innerHeight)
  offsets = headings.map(h => h.getBoundingClientRect().top + y)
  schedule()
}

function positionSheet() {
  if (!trigger.value || !sheet.value) return
  const bounds = trigger.value.getBoundingClientRect()
  const edge = Math.max(12, document.documentElement.clientWidth - bounds.right)
  sheet.value.style.setProperty('--toc-right', edge + 'px')
  sheet.value.style.setProperty('--toc-top', (bounds.bottom + 16) + 'px')
}

async function openContents() {
  measure()
  cancelAnimationFrame(frame)
  update()
  positionSheet()
  sheet.value?.showModal()
  await nextTick()
  const list = sheet.value?.querySelector('nav')
  const active = list?.querySelector<HTMLElement>('[aria-current]')
  if (list) list.scrollTop = active ? active.offsetTop - list.clientHeight / 3 : 0
}

function jump(id: string) {
  sheet.value?.close()
  const target = document.getElementById(id)
  if (!target) return
  target.tabIndex = -1
  target.focus({ preventScroll: true })
}

function onResize() {
  if (!sheet.value?.open) return measure()
  if (!trigger.value?.getClientRects().length) sheet.value.close()
  else positionSheet()
}

onMounted(() => {
  article = document.querySelector('.vie-page-post .VPDoc .vp-doc')
  if (!article) return
  headings = Array.from(article.querySelectorAll<HTMLElement>('h2[id]'))
  links.value = headings.map(h => ({ id: h.id, title: h.textContent?.replace(/\u200b/g, '').trim() || h.id }))
  observer = new ResizeObserver(measure)
  observer.observe(article)
  const container = article.closest('.content-container')
  if (container) observer.observe(container)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', onResize)
  measure()
})
onUnmounted(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div ref="line" class="reading-line" aria-hidden="true" style="transform: scaleX(0)" />
  <button v-if="links.length" ref="trigger" class="reading-open" type="button" aria-haspopup="dialog" @click="openContents">
    <List :size="18" aria-hidden="true" /> 目录 <span>{{ percent }}%</span>
  </button>
  <dialog ref="sheet" class="reading-sheet" aria-label="文章目录" @close="measure" @click.self="sheet?.close()">
    <header>
      <strong>文章目录</strong>
      <span>已读 {{ percent }}%</span>
      <button type="button" aria-label="关闭目录" @click="sheet?.close()"><X :size="19" /></button>
    </header>
    <nav aria-label="本文章节">
      <a v-for="link in links" :key="link.id" :href="'#' + link.id"
        :aria-current="current === link.id ? 'location' : undefined" @click="jump(link.id)">{{ link.title }}</a>
    </nav>
    <footer>
      <a href="#post-title" @click="jump('post-title')"><ArrowUp :size="16" /> 返回标题</a>
      <span>共 {{ links.length }} 节</span>
    </footer>
  </dialog>
</template>
