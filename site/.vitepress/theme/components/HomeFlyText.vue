<script lang="ts">
const revealedHeadings = new Set<string>()
</script>

<script setup lang="ts">
import { useRoute } from 'vitepress'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ text: string; revealKey?: string }>()
const route = useRoute()
const element = ref<HTMLElement>()
const state = ref<'pending' | 'played'>()
let observer: IntersectionObserver | undefined

onMounted(() => {
  const target = element.value
  const key = `${route.path}\n${props.revealKey ?? props.text}`
  if (!target || revealedHeadings.has(key) || typeof IntersectionObserver === 'undefined'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  state.value = 'pending'
  observer = new IntersectionObserver(([entry], activeObserver) => {
    if (!entry?.isIntersecting) return
    revealedHeadings.add(key)
    state.value = 'played'
    activeObserver.disconnect()
  }, { rootMargin: '-76px 0px -12px 0px' })
  observer.observe(target)
})

onBeforeUnmount(() => observer?.disconnect())

const wordSegmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh-CN', { granularity: 'word' }) : undefined
const glyphSegmenter = wordSegmenter && new Intl.Segmenter('zh-CN')

const groups = computed(() => {
  const tokens = wordSegmenter
    ? Array.from(wordSegmenter.segment(props.text), ({ segment }) => segment)
    : props.text.match(/\w+|\s+|[^\s]/gu) ?? []
  const segments = tokens.map((token) => {
    if (!token.trim()) return { space: token, glyphs: [] }
    const glyphs = glyphSegmenter ? Array.from(glyphSegmenter.segment(token), ({ segment }) => segment) : Array.from(token)
    return { space: '', glyphs }
  })
  const count = segments.reduce((total, { glyphs }) => total + glyphs.length, 0)
  const delayStep = Math.min(76, 520 / Math.max(1, count - 1))
  let order = 0

  return segments.map(({ space, glyphs }) => ({
    space,
    glyphs: glyphs.map((text) => {
      const index = order++
      return { text, delay: Math.round(index * delayStep), direction: index % 4 }
    }),
  }))
})
</script>

<template>
  <span ref="element" class="dn-fly-text" :data-fly-state="state">
    <span class="dn-fly-source">{{ text }}</span>
    <span aria-hidden="true">
      <template v-for="(group, index) in groups" :key="index">
        <span v-if="group.space">{{ group.space }}</span>
        <span v-else class="dn-fly-word">
          <span
            v-for="glyph in group.glyphs"
            :key="glyph.delay"
            class="dn-fly-glyph"
            :data-flight="glyph.direction"
            :style="{ '--dn-glyph-delay': `${glyph.delay}ms` }"
          >{{ glyph.text }}</span>
        </span>
      </template>
    </span>
  </span>
</template>
