import { nextTick } from 'vue'

// Bring the start of a stacked result into view without moving desktop focus.
export async function revealResult(panel: HTMLElement | null) {
  if (!panel || !window.matchMedia('(max-width: 800px)').matches) return
  await nextTick()
  if (panel.getBoundingClientRect().top < window.innerHeight - 180) return
  panel.focus({ preventScroll: true })
  panel.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
