import type { ContentData } from 'vitepress'

export interface Post {
  title: string
  url: string
  date: string
  description: string
  tags: string[]
  series?: string
  seriesOrder?: number
  category: string
  wordCount: number
  readingTime: number
}

export interface SeriesGroup {
  name: string
  description: string
  posts: Post[]
}

const seriesDescriptions: Record<string, string> = {
  '个人网站开发实录': '跟着一次文章访问，先看 VitePress 如何生成页面，再看 Spring Boot 怎样统计浏览，最后把两部分部署到同一个域名。',
  'Erpilot 开发实录': '从一次订单查询写起，逐步接入 MCP 工具、人工审批和故障恢复，再用评测检查政策答复与多轮改单。',
}

export function groupBySeries(posts: Post[]): SeriesGroup[] {
  const map = new Map<string, Post[]>()
  for (const p of posts) {
    if (!p.series) continue
    map.set(p.series, [...(map.get(p.series) ?? []), p])
  }
  return [...map.entries()].map(([name, posts]) => ({
    name,
    description: seriesDescriptions[name] ?? posts[0].description,
    posts: posts.sort((a, b) =>
      (a.seriesOrder ?? Infinity) - (b.seriesOrder ?? Infinity) ||
      +new Date(a.date) - +new Date(b.date) ||
      a.url.localeCompare(b.url),
    ),
  }))
}

export function toPost(p: ContentData): Post | null {
  const fm = p.frontmatter
  if (!fm.title || !fm.date || fm.draft) return null
  const body = (p.src ?? '').replace(/^---[\s\S]*?---/, '')
  const wordCount = body.replace(/\s/g, '').length
  return {
    title: fm.title,
    url: p.url.replace(/\.html$/, ''),
    date: fm.date instanceof Date ? fm.date.toISOString() : fm.date,
    description: fm.description ?? '',
    tags: fm.tags ?? [],
    series: fm.series,
    seriesOrder: Number.isInteger(fm.seriesOrder) && fm.seriesOrder > 0
      ? fm.seriesOrder
      : undefined,
    category: p.url.split('/')[2] ?? 'misc',
    wordCount,
    readingTime: Math.max(1, Math.ceil(wordCount / 400)),
  }
}
