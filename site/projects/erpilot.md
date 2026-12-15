---
title: Erpilot
layout: page
standaloneProject: true
description: 把订单、报销或工单系统接入 Agent。模型提出操作，人核对后再提交。如果请求超时，框架通过业务模块查询原请求的结果，避免重复写入。
image: /images/projects/generated/erpilot-approval.webp
aside: false
lastUpdated: false
jsonLd:
  '@context': https://schema.org
  '@type': SoftwareApplication
  name: Erpilot
  applicationCategory: DeveloperApplication
  operatingSystem: Web
  url: https://vie-vibe.cn/projects/erpilot
  description: 把订单、报销或工单系统接入 Agent。模型提出操作，人核对后再提交。如果请求超时，框架通过业务模块查询原请求的结果，避免重复写入。
---

<script setup>
import ProjectDetail from '../.vitepress/theme/components/ProjectDetail.vue'
import ErpilotProduct from '../.vitepress/theme/components/products/ErpilotProduct.vue'

const sections = [
  { href: '#experience', label: '审批流程' },
  { href: '#capabilities', label: '政策与库存' },
]
</script>

<ProjectDetail slug="erpilot" :sections="sections" :view="ErpilotProduct" />
