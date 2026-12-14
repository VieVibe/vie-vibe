<script setup lang="ts">
defineProps<{
  to?: string
  size: 'nav' | 'mast' | 'display'
}>()
</script>

<template>
  <a
    v-if="to"
    class="vie-wordmark"
    :class="'vie-wordmark--' + size"
    :href="to"
    aria-label="Vie 首页"
  >
    <img src="/favicon.svg" width="36" height="36" alt="" /><span class="vie-wordmark-name">Vie</span>
  </a>
  <span v-else class="vie-wordmark" :class="'vie-wordmark--' + size" aria-label="Vie">
    <img src="/favicon.svg" width="36" height="36" alt="" /><span class="vie-wordmark-name">Vie</span>
  </span>
</template>
