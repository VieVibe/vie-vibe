---
title: 阳光明媚
layout: page
standaloneProject: true
description: 阳光明媚是面向个人和摄影创作者的在线相册，支持原图整理、封面与连续阅读、空间漫游，以及受控分享链接和二维码海报。
image: /images/projects/generated/gallery-workspace.webp
aside: false
lastUpdated: false
head:
  - - link
    - rel: stylesheet
      href: https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@600;700&display=swap
jsonLd:
  '@context': https://schema.org
  '@type': SoftwareApplication
  name: 阳光明媚
  applicationCategory: MultimediaApplication
  operatingSystem: Web
  url: https://vie-vibe.cn/projects/vie-gallery
  image: https://vie-vibe.cn/images/projects/generated/gallery-workspace.webp
  description: 阳光明媚是面向个人和摄影创作者的在线相册，支持原图整理、封面与连续阅读、空间漫游，以及受控分享链接和二维码海报。
---

<script setup>
import ProjectDetail from '../.vitepress/theme/components/ProjectDetail.vue'
import GalleryProduct from '../.vitepress/theme/components/products/GalleryProduct.vue'

const sections = [
  { href: '#experience', label: '阅读相册' },
  { href: '#architecture', label: '创作与发布' },
]
</script>

<ProjectDetail slug="vie-gallery" :sections="sections" :view="GalleryProduct" />
