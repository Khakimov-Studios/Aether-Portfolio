import type { Directive } from 'vue'

/**
 * Yengil animatsiya direktivalari: bitta umumiy IntersectionObserver va
 * faqat transform/opacity (GPU) — kuchsiz telefonlarda ham silliq.
 *
 *   v-reveal                 — pastdan chiqadi
 *   v-reveal="{ from: 'left', delay: 120 }"
 *   v-pause                  — ichidagi cheksiz CSS animatsiyalar ekrandan tashqarida to'xtaydi
 */
type RevealOptions = { from?: 'up' | 'left' | 'right' | 'none'; delay?: number } | undefined

const OFFSET = { up: ['0', '28px'], left: ['-48px', '0'], right: ['48px', '0'], none: ['0', '0'] } as const

let revealIO: IntersectionObserver | null = null
const getRevealIO = () =>
  (revealIO ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        revealIO?.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  ))

export const vReveal: Directive<HTMLElement, RevealOptions> = {
  mounted(el, { value }) {
    const [x, y] = OFFSET[value?.from ?? 'up']
    el.dataset.reveal = ''
    el.style.setProperty('--rx', x)
    el.style.setProperty('--ry', y)
    if (value?.delay) el.style.setProperty('--rd', `${value.delay}ms`)
    getRevealIO().observe(el)
  },
  unmounted(el) {
    revealIO?.unobserve(el)
  },
}

let pauseIO: IntersectionObserver | null = null
const getPauseIO = () =>
  (pauseIO ??= new IntersectionObserver((entries) => {
    for (const e of entries) e.target.toggleAttribute('data-offscreen', !e.isIntersecting)
  }))

export const vPause: Directive<HTMLElement> = {
  mounted: (el) => getPauseIO().observe(el),
  unmounted: (el) => pauseIO?.unobserve(el),
}
