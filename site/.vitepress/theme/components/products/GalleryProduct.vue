<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import type { Project } from '../../../../projects.source'

defineProps<{ project: Project }>()

const fieldNotes = 'https://github.com/VieVibe/vie-gallery/blob/7979e320e793a48f23d5faf4bc3fc47cc26da039/docs/vie-wing-study.md'
const sampleCode = 'VIE-W2:-15:126:28:32:110:75:1'
</script>

<template>
  <header id="overview" class="gallery-hero" tabindex="-1">
    <div class="product-wrap gallery-hero__grid">
      <div class="gallery-hero__content">
        <p class="gallery-eyebrow">VIE · 交互数字作品</p>
        <h1>记忆的形状</h1>
        <p class="gallery-hero__description">七张照片织成一只光翼蝴蝶。看它在暗处展开，也可以停在一次振翅，把这一帧拆开来看。</p>
        <div class="product-actions">
          <a v-if="project.demo" class="product-button" :href="project.demo">体验《记忆的形状》 <ArrowUpRight :size="17" aria-hidden="true" /></a>
        </div>
        <p class="gallery-hero__note">免登录 · 在作品页加载 3D</p>
      </div>
      <figure v-if="project.cover" class="gallery-hero__frame">
        <img class="gallery-hero__photo" :src="project.cover.src" :alt="project.cover.alt" :width="project.cover.width" :height="project.cover.height" fetchpriority="high" />
        <figcaption>{{ project.cover.caption }}</figcaption>
      </figure>
    </div>
  </header>

  <section id="study" class="gallery-study product-section" aria-labelledby="gallery-study-title">
    <div class="product-wrap gallery-study__grid">
      <div class="product-section-intro">
        <p class="gallery-eyebrow">作品手记</p>
        <h2 id="gallery-study-title">同一片翼，拆开来看</h2>
        <p>照片、翼膜与光丝共用 840 个锚点。把成片和线框并排，能在同一次振翅里看出照片贴在哪里，翼尖又是怎样弯起来的。</p>
        <a class="product-text-link" :href="fieldNotes" target="_blank" rel="noopener noreferrer">
          阅读光翼开发手记 <ArrowUpRight :size="16" aria-hidden="true" />
        </a>
      </div>
      <div id="validation" class="gallery-study__experiment">
        <h3>用一枚实验码复现暮紫光翼</h3>
        <p>在作品里点「解构作品」和「参数实验」。展开「实验码与重置」，粘贴下方实验码并点「载入」。切到线框，试着把「翼尖弯曲」从正值拉向负值，再点「查看原样」对照。</p>
        <code>{{ sampleCode }}</code>
      </div>
    </div>
  </section>
</template>
