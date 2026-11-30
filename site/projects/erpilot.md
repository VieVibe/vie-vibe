---
title: Erpilot
layout: page
standaloneProject: true
description: 面向企业业务系统的可插拔 Agent 框架，统一处理查询、人工审批和执行恢复。提供 ERP 订单、HTTP 报销与 Roundup 工单示例。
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
  description: 面向企业业务系统的可插拔 Agent 框架，统一处理查询、人工审批和执行恢复。提供 ERP 订单、HTTP 报销与 Roundup 工单示例。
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
