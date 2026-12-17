<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Menu, X } from '@lucide/vue'
import type { Component } from 'vue'
import { data as projects } from '../../../projects.data'
import { legacyProjectLogTarget, projectLogPath } from './logAnchor'

const props = defineProps<{
  slug: string
  sections: { href: string; label: string }[]
  view: Component
}>()
const project = computed(() => projects.find((item) => item.slug === props.slug))

const menuOpen = ref(false)
const toggle = ref<HTMLButtonElement>()
const nav = ref<HTMLElement>()

function dismiss(event: Event) {
  if (event.target instanceof Node && !nav.value?.contains(event.target)) menuOpen.value = false
}

function followLegacyLink() {
  const { search, hash } = window.location
  const target = legacyProjectLogTarget(props.slug, search, hash)
  if (project.value && target) window.location.replace(target)
}

onMounted(() => {
  document.addEventListener('pointerdown', dismiss)
  document.addEventListener('focusin', dismiss)
  followLegacyLink()
  window.addEventListener('hashchange', followLegacyLink)
})
onUnmounted(() => {
  document.removeEventListener('pointerdown', dismiss)
  document.removeEventListener('focusin', dismiss)
  window.removeEventListener('hashchange', followLegacyLink)
})
</script>

<template>
  <div v-if="project" class="product-site" :class="'product-site--' + slug">
    <a class="product-skip vp-raw" href="#product-content">跳到产品介绍</a>
    <nav ref="nav" class="product-nav" @keydown.esc="menuOpen = false; toggle?.focus()" :aria-label="project.name + '导航'">
      <div class="product-wrap product-nav__inner">
        <a class="product-nav__brand vp-raw" @click="menuOpen = false" href="#overview">
          <img v-if="slug === 'glint'" src="/images/projects/glint-mint.png" alt="" width="34" height="34" />
          <img v-else-if="slug === 'vie-gallery'" src="/images/projects/vie-lightwing-mark.svg" alt="" width="34" height="34" />
          <span v-else class="product-nav__erp" aria-hidden="true">e</span>
          {{ project.name }}
        </a>
        <button ref="toggle" class="product-toggle" type="button" aria-controls="product-links" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          项目导航 <X v-if="menuOpen" :size="18" /><Menu v-else :size="18" />
        </button>
        <div id="product-links" class="product-nav__links" :class="{ expanded: menuOpen }" @click="menuOpen = false">
          <a v-for="section in sections" :key="section.href" class="product-nav__section vp-raw" :href="section.href">{{ section.label }}</a>
          <a :href="projectLogPath(slug)">开发日志</a>
          <a href="/projects">全部项目</a>
        </div>
      </div>
    </nav>

    <main id="product-content" tabindex="-1">
      <component :is="view" :project="project" />
    </main>

    <footer class="product-footer">
      <nav class="product-wrap product-footer__links" :aria-label="project.name + '相关链接'">
        <a href="/projects">全部项目</a>
        <a :href="projectLogPath(slug)">开发日志</a>
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer">GitHub 源码</a>
      </nav>
    </footer>
  </div>
  <main v-else class="vie-page">
    <p>未找到这个项目。<a href="/projects">返回项目列表</a></p>
  </main>
</template>
