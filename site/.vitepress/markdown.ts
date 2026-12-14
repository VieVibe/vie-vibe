import { renderMermaidSVG } from 'beautiful-mermaid'

// Caddyfile tokens used in the deployment notes. Shiki renders these at build time.
export const caddy = {
  name: 'caddy',
  scopeName: 'source.caddyfile',
  aliases: ['caddyfile'],
  patterns: [
    { name: 'comment.line.number-sign', match: '#.*$' },
    { name: 'variable.other.placeholder', match: '\\{[$A-Za-z_][^}\\s]*\\}' },
    { name: 'keyword.control.directive', match: '^\\s*[a-z_][a-z_0-9-]*\\b' },
    { name: 'string.quoted.double', begin: '"', end: '"' },
    { name: 'string.unquoted.path', match: '/[^\\s{}]*' },
    { name: 'constant.numeric.port', match: ':\\d+\\b' },
    { name: 'constant.language.matcher', match: '[*@]\\S*' },
    { name: 'punctuation.section.block', match: '[{}]' },
  ],
}

function diagramUri(source: string) {
  // Keep SVG styles isolated and omit the renderer's external font import.
  const svg = renderMermaidSVG(source, {
    font: 'Microsoft YaHei', bg: '#edf3f7', fg: '#162d40', accent: '#1b5f80',
    line: '#465f70', surface: '#ffffff', border: '#c0d1dd',
  }).replace(/@import url\([^)]*\);/g, '')
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64')
}

export function diagram(source: string, escapeHtml: (s: string) => string) {
  const vertical = source.replace(/^(\s*(?:flowchart|graph)\s+)LR\b/, '$1TD')
  const narrow = vertical === source ? '' :
    `<source media="(max-width: 620px)" srcset="${diagramUri(vertical)}">`
  return `<picture class="vie-mermaid">${narrow}<img decoding="async" src="${diagramUri(source)}" alt="${escapeHtml(source.trim())}"></picture>`
}
