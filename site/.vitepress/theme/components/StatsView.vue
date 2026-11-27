<script setup lang="ts">
import { computed, ref } from 'vue'
import VieShell from './VieShell.vue'

interface DayPoint { date: string; pv: number; uv: number }
interface PathCount { path: string; pv: number }
interface SourceCount { source: string; pv: number }
interface Summary {
  totalPv: number; totalUv: number; todayPv: number; todayUv: number
  trend: DayPoint[]; topPages: PathCount[]; sources: SourceCount[]
}

const key = ref('')
const data = ref<Summary | null>(null)
const error = ref('')
const loading = ref(false)

async function load() {
  if (loading.value || !key.value) return
  loading.value = true
  error.value = ''
  try {
    const credentials = new TextEncoder().encode(`vie:${key.value}`)
    const res = await fetch('/api/stats/summary', {
      headers: { Authorization: `Basic ${btoa(String.fromCharCode(...credentials))}` },
      cache: 'no-store',
    })
    if (res.status === 401) throw new Error('口令错误')
    if (res.status === 429) throw new Error('尝试次数过多，请稍后重试。')
    if (res.status === 503) throw new Error('统计服务暂不可用，请稍后重试。')
    if (!res.ok) throw new Error(`请求失败（${res.status}）`)
    data.value = await res.json()
    key.value = ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : '请求失败'
  } finally {
    loading.value = false
  }
}

const maxPv = computed(() =>
  Math.max(1, ...(data.value?.trend.map((d) => d.pv) ?? [1])))
</script>

<template>
  <VieShell path="stats-view" hint="private">
    <section v-if="!data" class="vie-panel vie-panel--gate">
      <h2 class="vie-feed-label">访问统计</h2>
      <p class="vie-code-comment">输入口令查看后台汇总数据。</p>
      <form class="vie-gate-form" @submit.prevent="load">
        <input
          v-model="key"
          type="password"
          class="vie-gate-input"
          aria-label="访问统计口令"
          placeholder="访问口令"
          required
        />
        <button type="submit" class="vie-run-btn" :disabled="loading">
          {{ loading ? '正在查询…' : '查看统计' }}
        </button>
      </form>
      <p v-if="error" class="vie-gate-error" role="alert">{{ error }}</p>
    </section>

    <template v-else>
      <div class="vie-stats-cards">
        <div class="vie-tile vie-stats-card">
          <span class="vie-badge">total</span>
          <b class="vie-stats-num">{{ data.totalPv }}</b>
          <span class="vie-stats-label">PV</span>
        </div>
        <div class="vie-tile vie-stats-card">
          <span class="vie-badge">users</span>
          <b class="vie-stats-num">{{ data.totalUv }}</b>
          <span class="vie-stats-label">累计 UV</span>
        </div>
        <div class="vie-tile vie-stats-card">
          <span class="vie-badge">today</span>
          <b class="vie-stats-num">{{ data.todayPv }}</b>
          <span class="vie-stats-label">今日 PV</span>
        </div>
        <div class="vie-tile vie-stats-card">
          <span class="vie-badge">today</span>
          <b class="vie-stats-num">{{ data.todayUv }}</b>
          <span class="vie-stats-label">今日 UV</span>
        </div>
      </div>

      <section class="vie-panel">
        <h2 class="vie-feed-label">近 30 天趋势</h2>
        <div v-if="data.trend.some((d) => d.pv > 0)" class="vie-trend" role="img" aria-label="近 30 天 PV 趋势">
          <div
            v-for="d in data.trend"
            :key="d.date"
            class="vie-trend-bar"
            :title="`${d.date}：PV ${d.pv} / UV ${d.uv}`"
            :style="{ height: (d.pv / maxPv * 100) + '%' }"
          />
        </div>
        <p v-else class="vie-empty">近 30 天暂无访问记录。</p>
      </section>

      <section class="vie-panel">
        <h2 class="vie-feed-label">Top Pages</h2>
        <div v-if="data.topPages.length" class="vie-table-wrap">
          <table class="vie-table">
            <thead>
              <tr><th>path</th><th>pv</th></tr>
            </thead>
            <tbody>
              <tr v-for="p in data.topPages" :key="p.path">
                <td>{{ p.path }}</td>
                <td>{{ p.pv }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="vie-empty">暂无页面访问记录。</p>
      </section>

      <section class="vie-panel">
        <h2 class="vie-feed-label">Sources</h2>
        <div v-if="data.sources.length" class="vie-table-wrap">
          <table class="vie-table">
            <thead>
              <tr><th>source</th><th>pv</th></tr>
            </thead>
            <tbody>
              <tr v-for="s in data.sources" :key="s.source">
                <td>{{ s.source }}</td>
                <td>{{ s.pv }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="vie-empty">暂无访问来源记录。</p>
      </section>
    </template>
  </VieShell>
</template>
