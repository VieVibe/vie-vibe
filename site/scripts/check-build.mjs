import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../.vitepress/dist/', import.meta.url))
const origin = 'https://vie-vibe.cn'
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
const pages = (await readdir(dist, { recursive: true }))
  .map((file) => file.replaceAll('\\', '/'))
  .filter((file) => file.endsWith('.html') && file !== '404.html')
const expected = []

for (const file of pages) {
  const url = file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')
  const encodedUrl = url.split('/').map(encodeURIComponent).join('/')
  const html = await readFile(path.join(dist, file), 'utf8')
  const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1]
  assert.equal(canonical, `${origin}/${encodedUrl}`, `Canonical URL for ${file}`)
  if (!/<meta name="robots" content="[^"]*\bnoindex\b[^"]*">/i.test(html)) expected.push(canonical)
}

assert.deepEqual(urls.sort(), expected.sort(), 'Sitemap URLs must match indexable page canonicals')
assert.ok(!urls.includes(`${origin}/stats-view`), 'Private statistics page must stay out of the sitemap')

const glintHtml = await readFile(path.join(dist, 'projects/glint.html'), 'utf8')
const glintDownload = '/downloads/glint/Glint-win-x64.zip'
const glintButtons = [...glintHtml.matchAll(/<a\b[^>]*>/g)]
  .map(([tag]) => tag)
  .filter((tag) => tag.includes(`href="${glintDownload}"`) && /\sdownload(?:=|\s|>)/.test(tag))
assert.equal(glintButtons.length, 2, 'Both Glint download buttons must download from the site')
assert.ok(glintHtml.includes(`"downloadUrl":"${origin}${glintDownload}"`), 'Glint structured data must use the site download')

const lightwingUrl = 'https://gallery.vie-vibe.cn/g/art/memory'
const galleryHtml = await readFile(path.join(dist, 'projects/vie-gallery.html'), 'utf8')
const galleryCtas = [...galleryHtml.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag)
  .filter((tag) => tag.includes(`href="${lightwingUrl}"`))
assert.equal(galleryCtas.length, 1, 'The artwork should have only one experience link')
assert.match(galleryHtml, /体验《记忆的形状》/, 'Gallery should invite visitors to the current work')
const galleryLogHtml = await readFile(path.join(dist, 'projects/vie-gallery/devlog.html'), 'utf8')
assert.match(galleryLogHtml, /振翅、回旋，把流光送到翼尖/, 'The artwork development log should be kept')
assert.match(galleryHtml, /VIE-W2:-15:126:28:32:110:75:1/, 'Gallery should expose a reproducible study example')
assert.match(galleryHtml, /href="https:\/\/github\.com\/VieVibe\/vie-gallery\/blob\/[a-f0-9]{40}\/docs\/vie-wing-study\.md"/, 'The gallery should link to the exact published field notes')
assert.ok(!/<(?:canvas|iframe)\b/i.test(galleryHtml), 'Gallery landing must not embed the WebGL work')
for (const file of pages) {
  const html = await readFile(path.join(dist, file), 'utf8')
  assert.doesNotMatch(html, /<a\b[^>]*href="https:\/\/gallery\.vie-vibe\.cn\/app(?:[/"?#])/, `Retired Gallery link in ${file}`)
  assert.doesNotMatch(html, /阳光明媚|《山海之间》|旧在线相册|打开创作工作区|查看旧版案例|\/images\/projects\/(?:gallery-(?:coast|forest|lake)\.webp|generated\/gallery-(?:workspace|styles)\.webp)/, `Retired Gallery material in ${file}`)
}

const diagramPage = await readFile(path.join(dist, 'articles/meta/how-this-site-works.html'), 'utf8')
const diagrams = [...diagramPage.matchAll(/data:image\/svg\+xml;base64,([\w+/=]+)/g)]
assert.ok(diagrams.length >= 2, 'Expected static desktop and mobile diagrams')
for (const [, data] of diagrams) {
  const svg = Buffer.from(data, 'base64').toString()
  for (const label of ['访客', '静态文件', '/api', 'SpringBoot', 'MySQL']) {
    assert.ok(svg.includes(label), `Missing architecture diagram label: ${label}`)
  }
  assert.ok(!svg.includes('@import'), 'Diagrams must not request remote fonts')
}
const caddyPage = await readFile(path.join(dist, 'articles/devops/caddy-reverse-proxy.html'), 'utf8')
assert.match(caddyPage, /<span style="[^"]*--shiki-light:[^"]*">\s*reverse_proxy<\/span>/,
  'Caddy directives should have their own syntax tokens')

console.log(`check-build ok (${urls.length} indexable pages)`)
