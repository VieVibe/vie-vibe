---
title: 记忆的形状
layout: page
standaloneProject: true
description: 七张照片织成一只光翼蝴蝶。进入作品，看光翼振翅，再把同一帧拆成翼膜、线框和数学曲线。
image: /images/projects/vie-lightwing.jpg
aside: false
lastUpdated: false
head:
  - - link
    - rel: stylesheet
      href: https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@600;700&display=swap
jsonLd:
  '@context': https://schema.org
  '@type': CreativeWork
  name: 记忆的形状
  url: https://vie-vibe.cn/projects/vie-gallery
  image: https://vie-vibe.cn/images/projects/vie-lightwing.jpg
  description: 七张照片织成一只光翼蝴蝶。进入作品，看光翼振翅，再把同一帧拆成翼膜、线框和数学曲线。
---

<script setup>
import ProjectDetail from '../.vitepress/theme/components/ProjectDetail.vue'
import GalleryProduct from '../.vitepress/theme/components/products/GalleryProduct.vue'

const sections = [
  { href: '#study', label: '技术解构' },
]
</script>

<ProjectDetail slug="vie-gallery" :sections="sections" :view="GalleryProduct" />
