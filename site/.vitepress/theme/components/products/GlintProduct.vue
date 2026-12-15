<script setup lang="ts">
import { ArrowDown, ArrowUpRight, Calculator, FileText, FolderOpen, MessageCircle, Search } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import type { Project } from '../../../../projects.source'
import { searchDemoApps } from './glintDemo'

defineProps<{ project: Project }>()

const icons = { 微信: MessageCircle, 计算器: Calculator, 记事本: FileText, 文件资源管理器: FolderOpen }
const query = ref('wx')
const selected = ref(0)
const launched = ref('')
const showSource = ref(false)
const transparency = ref(35)
const blur = ref(55)
const readme = {
  title: '轻启 Glint',
  intro: 'Windows 应用启动器与文件快速预览。',
  shortcuts: [
    'Alt+Space 搜索并打开应用',
    'Space 预览资源管理器中选中的文件',
    'Ctrl+M 切换 Markdown 排版与源码',
  ],
  note: '这份 README 用于演示文件预览。',
}
const readmeSource = [
  `# ${readme.title}`, '', readme.intro, '', '## 键盘操作', '',
  ...readme.shortcuts.map((shortcut) => `- ${shortcut}`), '', `> ${readme.note}`,
].join('\n')
const results = computed(() => searchDemoApps(query.value))
watch(query, () => { selected.value = 0; launched.value = '' })

function move(step: number) {
  const count = results.value.length
  if (count) {
    selected.value = (selected.value + step + count) % count
    launched.value = ''
  }
}

function launch(index = selected.value) {
  const app = results.value[index]
  if (app) {
    selected.value = index
    launched.value = app.name
  }
}

function handleSearchKey(event: KeyboardEvent) {
  if (event.isComposing || event.keyCode === 229) return
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    event.preventDefault()
    move(event.key === 'ArrowUp' ? -1 : 1)
  }
  if (event.key === 'Enter') launch()
  if (event.key === 'Escape') query.value = ''
}
</script>

<template>
  <header id="overview" class="glint-hero" tabindex="-1">
    <div class="product-wrap glint-hero__stage">
      <div class="glint-hero__copy">
        <h1>轻启 Glint</h1>
        <p>按 Alt+Space，输入 wx 找到微信，回车启动。在桌面或资源管理器选中文件，按空格就能预览。</p>
        <div class="product-actions">
          <a class="product-button" :href="project.download" download>下载 v0.3.4（Windows x64）</a>
          <a class="product-text-link vp-raw" href="#experience">试搜 wx <ArrowDown :size="16" aria-hidden="true" /></a>
        </div>
      </div>
      <div id="experience" class="mint-stage" tabindex="-1">
        <div class="glint-launcher" data-ui>
          <div class="mint-bar">
            <img src="/images/projects/glint-mint.png" width="34" height="34" alt="" />
            <label for="glint-search-input">轻启 Glint</label>
            <button v-if="results[selected]" type="button" @click="launch()">
              {{ results[selected].name }} ↵
            </button>
          </div>
          <div class="glint-launcher__input">
            <Search :size="21" aria-hidden="true" />
            <input
              id="glint-search-input"
              v-model="query"
              type="search"
              placeholder="输入应用名、拼音或首字母"
              autocomplete="off"
              spellcheck="false"
              @keydown="handleSearchKey"
            />
          </div>
          <ul v-if="results.length" class="glint-launcher__results">
            <li v-for="(app, index) in results" :key="app.name">
              <button type="button" :class="{ 'is-selected': index === selected }" :aria-label="'模拟打开' + app.name" @click="launch(index)">
                <span class="glint-app-icon"><component :is="icons[app.name as keyof typeof icons]" :size="18" aria-hidden="true" /></span>
                <strong>{{ app.name }}</strong>
                <kbd v-if="index === selected" aria-hidden="true">Enter</kbd>
              </button>
            </li>
          </ul>
          <p v-else class="glint-launcher__empty">没有找到示例应用。</p>
          <div class="glint-launcher__footer" role="status">
            <template v-if="launched">模拟启动：{{ launched }}</template>
            <template v-else>网页演示 · ↑ ↓ 选择，回车模拟启动，不会打开本机应用<span v-if="results[selected]" class="glint-announcement">。当前选中{{ results[selected].name }}。</span></template>
          </div>
          <div class="glint-launcher__examples" role="group" aria-label="示例搜索词">
            <button v-for="example in ['微信', 'weixin', 'wx', 'calc']" :key="example" type="button" :aria-pressed="query === example" @click="query = example">{{ example }}</button>
          </div>
        </div>
      </div>
    </div>
  </header>

  <section aria-label="窗口外观与快捷键" class="product-section glint-search" tabindex="-1">
    <div class="product-wrap glint-search__grid">
      <div class="product-section-intro">
        <h2>调整窗口的透明度和磨砂强度</h2>
        <p>背景太亮时，可以调低透明度。这里的滑块只影响网页演示，桌面版的搜索和预览窗口共用同一套设置。</p>
      </div>
      <div class="mint-settings">
        <label>透明度 <input type="range" v-model.number="transparency" max="80" />{{ transparency }}%</label>
        <label>磨砂强度 <input type="range" v-model.number="blur" />{{ blur }}%</label>
      </div>
      <dl id="architecture" class="glint-keymap" aria-label="Glint 快捷键">
        <div><dt><kbd>Alt</kbd> + <kbd>Space</kbd></dt><dd>打开搜索框，快捷键冲突时可在托盘中更改</dd></div>
        <div><dt><kbd>Ctrl</kbd> + <kbd>D</kbd></dt><dd>固定或取消固定应用</dd></div>
        <div><dt><kbd>Ctrl</kbd> + <kbd>E</kbd></dt><dd>给应用起个别名，补上习惯使用的拼音读法</dd></div>
        <div><dt><kbd>Alt</kbd> + <kbd>1–8</kbd></dt><dd>直接启动对应结果</dd></div>
      </dl>
    </div>
  </section>

  <section id="capabilities" class="glint-preview product-section" tabindex="-1">
    <div class="product-wrap glint-preview__grid">
      <div class="product-section-intro">
        <h2>选中文件，<br />按空格就能看</h2>
        <p>找表格时，可以先切换 Excel 工作表、查看单元格内容。预览为只读模式。Word 和 PowerPoint 支持查看文字。要核对图表和排版，按 <kbd>Enter</kbd> 用默认应用打开。</p>
        <p>图片、视频、PDF 和源码也能预览。滚动浏览，按住 <kbd>Shift</kbd> 滚动缩放，再按空格收起。试试切换这份 README 的排版和源码。</p>
      </div>
      <figure class="glint-preview__window" data-ui>
        <figcaption class="glint-preview__bar">
          <strong>README.md</strong>
          <div class="glint-preview__views" role="group" aria-label="Markdown 视图">
            <button type="button" :aria-pressed="!showSource" aria-controls="glint-preview-body" @click="showSource = false">排版</button>
            <button type="button" :aria-pressed="showSource" aria-controls="glint-preview-body" @click="showSource = true">源码</button>
          </div>
        </figcaption>
        <div id="glint-preview-body" class="glint-preview__paper" aria-live="polite">
          <pre v-if="showSource"><code>{{ readmeSource }}</code></pre>
          <article v-else class="mint-document">
            <h3>{{ readme.title }}</h3>
            <p>{{ readme.intro }}</p>
            <strong>键盘操作</strong>
            <ul><li v-for="key in readme.shortcuts" :key="key">{{ key }}</li></ul>
            <p>{{ readme.note }}</p>
          </article>
        </div>
      </figure>
    </div>
  </section>

  <section id="validation" class="product-close">
    <div class="product-wrap product-close__inner">
      <div class="product-section-intro">
        <h2>完整解压，运行 Glint.exe</h2>
        <p>适用于 Windows 10（2004 及以上）和 Windows 11，需 x64 系统。便携包自带 .NET 运行时。更新前先从托盘退出旧版，再替换整个程序目录。</p>
      </div>
      <div class="product-actions">
        <a class="product-button" :href="project.download" download>下载 v0.3.4 便携版</a>
        <a class="product-text-link" :href="project.github + '/releases/tag/v0.3.4'" target="_blank" rel="noopener noreferrer">查看 v0.3.4 发布说明 <ArrowUpRight :size="15" aria-hidden="true" /></a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mint-stage, .glint-preview__paper {
  background: radial-gradient(ellipse at 15% 0%, #effff7, transparent 58%),
    linear-gradient(135deg, #83d4bb, #b6ece6 48%, #59ab9f 49%, #195950);
  border-radius: 24px;
  padding: clamp(12px, 4vw, 48px);
}
.mint-stage {
  max-width: 860px;
  margin: 28px auto 0;
  scroll-margin-top: 100px;
}
.mint-stage .glint-launcher, .mint-document, .glint-preview__paper pre {
  margin: auto;
  background: rgb(255 255 255 / v-bind('1 - transparency / 100'));
  backdrop-filter: blur(v-bind("blur * 0.35 + 'px'"));
  color: #103d38;
  border: 1px solid #ffffffb3;
  border-radius: 20px;
  box-shadow: 0 16px 36px #124c4626;
}
.mint-bar, .mint-settings label {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  font-weight: 600;
}
.mint-bar button {
  margin-left: auto;
  border-radius: 30px;
  padding: 7px 14px;
  background: #145950;
  color: white;
  cursor: pointer;
}
.mint-settings label {
  display: grid;
  grid-template-columns: 5em 1fr 3em;
}
.mint-settings input { width: 100%; min-width: 0; accent-color: #17685c; }
.glint-preview__paper { aspect-ratio: auto; padding: 16px; }
.mint-document { padding: 22px; line-height: 1.8; }
.mint-document p { margin: 10px 0; }
</style>
