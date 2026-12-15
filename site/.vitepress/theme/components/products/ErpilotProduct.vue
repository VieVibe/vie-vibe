<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Project } from '../../../../projects.source'

defineProps<{ project: Project }>()

const steps = [
  { title: '准备草稿', state: 'draft', status: '草稿 v2', description: '把两种商品和报价保存为草稿 v2。每次修改都会留下新版本，草稿阶段不预留库存。', inventory: '库存保持不变' },
  { title: '等待审批', state: 'pending', status: '待人工批准', description: '请核对两行商品和合计金额。你这次确认的是 v2。如果草稿已改成 v3，旧批准就不能继续使用。', inventory: '库存保持不变' },
  { title: '批准并执行', state: 'approved', status: '已建单 · 待付款', description: '这次复核通过，系统创建一张待付款订单。如果提交后响应丢失，系统会先按原请求号查单。', inventory: '库存扣减青瓷茶具 10 件、宣纸礼盒 50 件' },
  { title: '拒绝', state: 'rejected', status: '已拒绝', description: '本次审批结束，没有创建订单。可以返回草稿修改数量或商品，再提交新版本。', inventory: '库存保持不变' },
]
const current = ref(0)
const step = computed(() => steps[current.value])
const approvalImage = '/images/projects/generated/erpilot-approval.webp'
const orderTotal = '¥3,355.00'
</script>

<template>
  <header id="overview" class="erp-hero" tabindex="-1">
    <div class="product-wrap erp-hero__grid">
      <div class="erp-hero__copy">
        <h1>让 Agent 备单，<br />由你确认提交</h1>
        <p>Erpilot 把查询、审批和执行恢复接入同一个工作台。每个实例加载一个业务模块，由模块对接订单、报销或工单系统，核对操作权限和提交结果。</p>
        <div class="product-actions">
          <a class="product-button vp-raw" href="#experience">走一遍审批流程</a>
          <a class="product-text-link" :href="project.github + '/blob/main/docs/demo-guide.md'" target="_blank" rel="noopener noreferrer">本地演示指南</a>
        </div>
      </div>
      <figure class="erp-hero__figure">
        <a class="product-image-link" :href="approvalImage" target="_blank" rel="noopener noreferrer" aria-label="放大查看 Erpilot 审批工作台示意图">
          <img :src="approvalImage" width="1672" height="941" alt="Erpilot 待审批订单工作台的 AI 生成示意图" fetchpriority="high" />
        </a>
        <figcaption>
          <span class="erp-hero__receipt">
            <strong>{{ orderTotal }}</strong>
            <span>草稿 v2 · 等待人工批准</span>
          </span>
          <span>审批工作台 · AI 生成示意</span>
        </figcaption>
      </figure>
    </div>
  </header>

  <section id="experience" class="erp-flow product-section" tabindex="-1">
    <div class="product-wrap">
      <div class="product-section-intro">
        <h2>这笔订单什么时候扣库存？</h2>
        <p>先看草稿和待审批状态，再比较批准与拒绝两种结果。网页演示使用固定数据，不会提交真实订单。</p>
      </div>
      <div class="erp-flow__steps" role="group" aria-label="订单审批状态">
        <button v-for="(item, index) in steps" :key="item.state" type="button" :aria-pressed="index === current" aria-controls="erp-flow-preview" @click="current = index">
          {{ item.title }}
        </button>
      </div>
      <div id="erp-flow-preview" class="erp-flow__preview" :data-state="step.state" data-ui aria-live="polite">
        <div>
          <div class="erp-order__head"><h3>演示客户的订单</h3><span>{{ step.status }}</span></div>
          <dl class="erp-order__lines">
            <div><dt>青瓷茶具 <span>A1001</span></dt><dd>10 件</dd></div>
            <div><dt>宣纸礼盒 <span>B2001</span></dt><dd>50 件</dd></div>
            <div><dt>订单金额</dt><dd><strong>{{ orderTotal }}</strong></dd></div>
          </dl>
        </div>
        <div :key="step.state" class="erp-order__note">
          <p>{{ step.description }}</p>
          <p><strong>{{ step.inventory }}</strong></p>
        </div>
      </div>
      <p><a class="product-text-link" href="/articles/ai/langgraph-approval">查看 LangGraph 如何恢复审批 →</a></p>
    </div>
  </section>

  <section id="capabilities" class="product-section erp-evidence" tabindex="-1">
    <div class="product-wrap">
      <div class="product-section-intro">
        <h2>政策与库存如何核对</h2>
        <p>问退货政策时，需要看到条款适用的范围。问该补多少货时，需要知道销量取了哪段时间。两种回答各有核对方法。</p>
      </div>
      <div class="erp-evidence__grid">
        <figure data-motion-media>
          <a class="product-image-link" href="/images/projects/generated/erpilot-evidence.webp" target="_blank" rel="noopener noreferrer" aria-label="放大查看政策证据示意图">
            <img src="/images/projects/generated/erpilot-evidence.webp" width="1672" height="941" alt="政策证据卡的 AI 生成示意图，展示来源和高亮原文" loading="lazy" decoding="async" />
          </a>
          <figcaption><h3>政策原文</h3><p>逐项列出引用的条款、来源和版本。比如政策只写了退货期限，页面会指出还缺退货地址。</p><small>AI 生成示意</small></figcaption>
        </figure>
        <figure data-motion-media>
          <a class="product-image-link" href="/images/projects/generated/erpilot-inventory.webp" target="_blank" rel="noopener noreferrer" aria-label="放大查看补货建议示意图">
            <img src="/images/projects/generated/erpilot-inventory.webp" width="1568" height="1003" alt="库存与补货建议的 AI 生成示意图" loading="lazy" decoding="async" />
          </a>
          <figcaption><h3>补货建议</h3><p>根据统计期内的销量、现有库存和采购周期估算数量。工作台只展示建议，采购由人决定。</p><small>AI 生成示意</small></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section id="architecture" class="product-close">
    <div id="validation" class="product-wrap product-close__inner">
      <div class="product-section-intro">
        <h2>运行示例，或接入自己的系统</h2>
        <p>用脚本模型和临时数据库在本机跑完订单流程，无需模型密钥。要接入外部服务，可以参考 HTTP 报销示例和 Roundup 工单插件。</p>
      </div>
      <div class="product-actions">
        <a class="product-button" :href="project.github + '/blob/main/docs/demo-guide.md'" target="_blank" rel="noopener noreferrer">打开本地演示指南</a>
        <a class="product-text-link" :href="project.github + '/blob/main/docs/business-modules.md'" target="_blank" rel="noopener noreferrer">查看业务模块接入</a>
      </div>
    </div>
  </section>
</template>
