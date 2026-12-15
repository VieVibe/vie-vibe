---
title: 阳光明媚
layout: page
standaloneProject: true
description: 为一组照片选封面、排顺序，发布成在线相册。访客能逐张翻看，也能进入三维空间。分享时可设置密码、有效期和下载权限。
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
  description: 为一组照片选封面、排顺序，发布成在线相册。访客能逐张翻看，也能进入三维空间。分享时可设置密码、有效期和下载权限。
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
