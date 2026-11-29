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

console.log(`check-build ok (${urls.length} indexable pages)`)
