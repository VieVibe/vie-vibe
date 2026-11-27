---
title: 轻启 Glint
layout: page
standaloneProject: true
description: Windows 应用启动器与文件预览工具。用 Alt+Space 搜索中文、拼音和别名，在资源管理器按 Space 预览文件。提供 Windows x64 便携版。
image: /images/projects/glint-launcher.webp
aside: false
lastUpdated: false
jsonLd:
  '@context': https://schema.org
  '@type': SoftwareApplication
  name: 轻启 Glint
  applicationCategory: UtilitiesApplication
  operatingSystem: Windows
  url: https://vie-vibe.cn/projects/glint
  image: https://vie-vibe.cn/images/projects/glint-launcher.webp
  downloadUrl: https://github.com/VieVibe/Glint/releases/latest/download/Glint-win-x64.zip
  description: Windows 应用启动器与文件预览工具。用 Alt+Space 搜索应用，在资源管理器按 Space 预览文件。
---

<script setup>
import ProjectDetail from '../.vitepress/theme/components/ProjectDetail.vue'
import GlintProduct from '../.vitepress/theme/components/products/GlintProduct.vue'

const sections = [
  { href: '#experience', label: '应用搜索' },
  { href: '#capabilities', label: '文件预览' },
]
</script>

<ProjectDetail slug="glint" :sections="sections" :view="GlintProduct" />
