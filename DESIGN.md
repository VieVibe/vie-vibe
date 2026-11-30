# Design System — Vie

<!-- impeccable:design-schema 1 -->

## Direction

A fresh, light engineering portfolio: warm white, pale mint surfaces, and calm
green type pair technical writing with product illustrations grounded in the
actual interfaces. Articles
explain the decisions behind the work. Older dark terminal and illustrated
desktop directions have been superseded.

The homepage uses a **split stage**, seed `1062927142`, adapted to Vie's real
portfolio: “写清楚每一个技术决策” and the working product gallery share the
first screen. Project previews use AI-generated illustrations of the product
interface and show the complete image inside a framed, pale-mint stage. Project details,
recent writing and browser tools follow, with
one shared pale-mint footer across every page. The gallery is interactive and
keeps each full illustration visible. The existing global navigation is retained.

## Tokens

| Role | Value |
|---|---|
| Ground | `#F8FAF7` |
| Content surface | `#FFFFFF` |
| Primary ink | `#203C32` |
| Secondary ink | `#536C60` |
| Action green | `#237556` |
| Hover green | `#1A6147` |
| Soft green / footer | `#E9F5EE` |
| Boundary | `#E0E9E1` |
| Strong boundary | `#BED1C3` |
| Keyboard focus | `#237556` |

Shared tokens and final navigation styles live in `visual-polish.css`, imported
after the base component styles. Content-specific refinements follow in
`content-polish.css`. Quiet surfaces use tone changes; the shared shadow tokens
are `none`. Floating mobile navigation keeps an overlay shadow.

## Typography

- Titles and body: Noto Sans SC, then system UI fonts. No new font dependency.
- Code, structured tool output, and input: JetBrains Mono, then system monospace.
- Metadata: the body face with tabular numerals.
- Home display: two authored lines, fluid 36–68px; the first line stays intact
  at phone widths. Section headings are 25–36px.
- Main reading text: 16–17px with generous line height. Long code and tables
  scroll inside their own region; long URLs and identifiers wrap where needed.

## Navigation and layout

- One shared sticky navigation: 首页、文章、项目、工具、系列. Active routes
  receive `aria-current`. Search expands in place within the navigation. GitHub has an
  explicit label. On phones the menu closes after navigation, outside click,
  or Escape; Escape returns focus to the trigger.
- Local search includes article titles and descriptions from frontmatter,
  matching the visible Layout heading. Section results show their parent article
  and title-only results link to the real `#post-title` anchor.
- Navigation search reuses the VitePress full-text index, loaded on demand.
  The field grows leftward from its existing position; live suggestions remain
  attached below it, with recent articles, safe text highlighting, and one hit
  per article. There is no modal, backdrop, or page scroll lock. Ctrl/Cmd+K or
  `/` opens search; arrows select, Enter follows the result, and Escape restores
  the trigger. Phone layouts retain the V mark and fit the suggestions within
  the viewport. IME composition and stale asynchronous results are handled.
- Main home and navigation align on a 1240px canvas with 32px outer gutters,
  reduced to 20px on phones. Homepage sections have distinct compositions:
  split statement and gallery / project previews /
  divided article rows / mint tools panel / shared mint footer.
- Site content counts come from the actual articles, projects, and tool
  registry. Reading times and word counts share the build-time article source;
  both article and series loaders include Markdown source.
- Articles: combined title/summary/tag search and category filtering; category
  hashes remain linkable. Visible results and empty-state recovery are clear.
  Categories wrap instead of scrolling sideways; their mobile controls stay in
  document flow. Article bodies keep their white reading panel and dark code.
- Series: whole-card entries, reading-order directory, one H1, and accessible
  previous/next article controls.
- Projects: generated illustrations with captions, thumbnails, previous/next controls,
  image count, and original-image links. Every gallery instance has unique IDs.
  Project details retain sticky desktop TOC, collapsible phone TOC, filtered
  milestones, and per-entry deep links. Filtered-out entries are restored before
  a TOC jump.
- Tools: browser-only JSON, timestamp, and JWT processing; stacked workbenches on
  phones, 16px mobile inputs, clear error/output states, keyboard shortcuts, and
  visible clipboard-failure feedback. Timezone options load after mount while
  keeping the SSR first render deterministic.

## Motion and accessibility

Homepage project tabs crossfade in a fixed preview area and support arrow keys,
Home, and End. The mobile menu fades and shifts a few pixels as it opens or
closes. Article results update as visitors type.
`prefers-reduced-motion` removes animation, transitions, and smooth scrolling.
Interactive controls retain visible keyboard focus. Meaningful illustrations have
alt text; decorative icons are hidden from assistive technology.

## Imagery provenance

Product cover and detail illustrations were generated from the existing project
interfaces and are stored under `site/public/images/projects/generated/`. They
are labeled as AI-generated visualizations rather than evidence of real output.
The album's sample photographs remain as examples in its interactive gallery.

## History

- 2026-08–09: Bento and illustrated technical notebook explorations.
- 2026-09-24: project case studies, timeline, TOC, and on-demand Mermaid.
- 2026-09-30: Erpilot project and series introduced.
- 2026-10-05: article reading panel and category-filtered index.
- 2026-10-20: coordinated home, navigation, article/series, project, and tools
  display pass; reading-time data consistency and mobile interaction fixes.
- 2026-10-20: fresh mint theme; real gallery moved into the opening split;
  unified footer and content surfaces; complete-image display and wrapping filters.
- 2026-11-30: homepage previews prioritize product interfaces; framing,
  article dividers, project cards, navigation and footer were refined.
- 2026-11-30: replaced product screenshots with labeled AI-generated illustrations
  informed by the actual interfaces and capabilities.
