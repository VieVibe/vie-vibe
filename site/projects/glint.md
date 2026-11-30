---
title: 轻启 Glint
layout: page
standaloneProject: true
description: Windows 应用启动器与文件预览工具。按 Alt+Space 搜索应用，按 Space 预览文件。v0.3.3 支持 Excel 只读表格预览和工作表切换。
image: /images/projects/generated/glint-launcher.webp
aside: false
lastUpdated: false
jsonLd:
  '@context': https://schema.org
  '@type': SoftwareApplication
  name: 轻启 Glint
  applicationCategory: UtilitiesApplication
  operatingSystem: Windows
  url: https://vie-vibe.cn/projects/glint
  image: https://vie-vibe.cn/images/projects/generated/glint-launcher.webp
  downloadUrl: https://vie-vibe.cn/downloads/glint/Glint-win-x64.zip
  description: Windows 应用启动器与文件预览工具。按 Alt+Space 搜索应用，按 Space 预览文件。v0.3.3 支持 Excel 只读表格预览和工作表切换。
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
