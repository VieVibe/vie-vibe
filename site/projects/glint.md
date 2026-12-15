---
title: 轻启 Glint
layout: page
standaloneProject: true
description: 在 Windows 上按 Alt+Space，输入 wx 就能找到微信。在桌面或资源管理器选中文件，按空格预览图片、PDF、Markdown 或 Excel 工作表。
image: /images/projects/glint-mint.png
aside: false
lastUpdated: false
jsonLd:
  '@context': https://schema.org
  '@type': SoftwareApplication
  name: 轻启 Glint
  applicationCategory: UtilitiesApplication
  operatingSystem: Windows
  softwareVersion: '0.3.4'
  url: https://vie-vibe.cn/projects/glint
  image: https://vie-vibe.cn/images/projects/glint-mint.png
  downloadUrl: https://vie-vibe.cn/downloads/glint/Glint-win-x64.zip
  description: 在 Windows 上按 Alt+Space，输入 wx 就能找到微信。在桌面或资源管理器选中文件，按空格预览图片、PDF、Markdown 或 Excel 工作表。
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
