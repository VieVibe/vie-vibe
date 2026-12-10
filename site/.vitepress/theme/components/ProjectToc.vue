<script setup lang="ts">
import { Send } from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { LogEntryType, ProjectLogEntry } from '../../../projects.source'
import { logAnchorId } from './logAnchor'

const props = defineProps<{
  entries: ProjectLogEntry[]
  filter: LogEntryType | 'all'
}>()
const emit = defineEmits<{ 'select-log': [] }>()
const mobileMenu = ref<HTMLDetailsElement>()
const desktopTrack = ref<HTMLDivElement>()

async function navigate(event: MouseEvent, id: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (mobileMenu.value) mobileMenu.value.open = false
  emit('select-log')
  // A filtered entry may only get a layout box after the filter resets.
  event.preventDefault()
  await nextTick()
  const target = document.getElementById(id)
  if (!target) return
  if (location.hash !== `#${id}`) history.pushState({}, '', `#${id}`)
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior: 'instant', block: 'start' })
  queueMeasure()
}

const items = computed(() => props.entries.map((entry, index) => ({
  id: logAnchorId(props.entries.length, index),
  label: entry.title,
})))
const activeId = ref(items.value[0]?.id ?? '')

let rafId = 0
let trackResize: ResizeObserver | undefined

function positionMarker() {
  const track = desktopTrack.value
  const link = track?.querySelector<HTMLElement>('[aria-current="location"]')
  const sidebar = track?.closest('nav')
  if (!track || !link?.offsetHeight || !sidebar) return

  const { top, bottom, height } = link.getBoundingClientRect()
  const trackTop = track.getBoundingClientRect().top
  const sidebarBounds = sidebar.getBoundingClientRect()
  track.style.setProperty('--toc-marker-y', `${top - trackTop + height / 2}px`)

  if (top < sidebarBounds.top) sidebar.scrollTop += top - sidebarBounds.top
  else if (bottom > sidebarBounds.bottom) sidebar.scrollTop += bottom - sidebarBounds.bottom
}

const measure = () => {
  rafId = 0
  const targets = items.value.map(({ id }) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el?.getClientRects().length))
  if (!targets.length) return
  // A section owns the highlight while its heading sits near the viewport
  // top. The page tail (last log entry + footer) is too short to ever reach
  // that band, so hand the highlight to the last anchor at max scroll.
  const doc = document.documentElement
  if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
    activeId.value = targets[targets.length - 1].id
    return
  }
  let current = targets[0]
  for (const target of targets) {
    if (target.getBoundingClientRect().top > 180) break
    current = target
  }
  activeId.value = current.id
}

const queueMeasure = () => {
  if (!rafId) rafId = requestAnimationFrame(measure)
}

watch(() => [props.filter, props.entries], () => nextTick(queueMeasure))
watch([activeId, items], positionMarker, { flush: 'post' })

onMounted(() => {
  measure()
  if (desktopTrack.value) {
    trackResize = new ResizeObserver(positionMarker)
    trackResize.observe(desktopTrack.value)
  }
  window.addEventListener('scroll', queueMeasure, { passive: true })
  window.addEventListener('resize', queueMeasure, { passive: true })
})

onBeforeUnmount(() => {
  trackResize?.disconnect()
  window.removeEventListener('scroll', queueMeasure)
  window.removeEventListener('resize', queueMeasure)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <nav class="vp-raw vie-detail-toc" aria-label="日志索引">
    <details ref="mobileMenu" class="vie-toc-mobile">
      <summary>日志索引</summary>
      <ul class="vie-toc-list" role="list">
        <li v-for="item in items" :key="item.id">
          <a
            :href="'#' + item.id"
            class="vie-toc-link"
            :aria-current="activeId === item.id ? 'location' : undefined"
            @click="navigate($event, item.id)"
          >{{ item.label }}</a>
        </li>
      </ul>
    </details>
    <div class="vie-toc-desktop">
      <p class="vie-detail-toc__label">日志索引</p>
      <div ref="desktopTrack" class="vie-toc-track">
        <span class="vie-toc-marker" aria-hidden="true"><Send :size="10" /></span>
        <ul class="vie-toc-list" role="list">
          <li v-for="item in items" :key="item.id">
            <a
              :href="'#' + item.id"
              class="vie-toc-link"
              :aria-current="activeId === item.id ? 'location' : undefined"
              @click="navigate($event, item.id)"
            >{{ item.label }}</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
