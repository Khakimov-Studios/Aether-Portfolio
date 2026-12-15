import { ref, type Ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

/** Element ko'rinishga kelganda 0 dan target gacha sanaydi */
export function useCountUp(target: Ref<HTMLElement | null>, to: number, duration = 1600) {
  const value = ref(0)
  let started = false

  const { stop } = useIntersectionObserver(target, ([entry]) => {
    if (!entry?.isIntersecting || started) return
    started = true
    stop()
    const start = performance.now()
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      value.value = Math.round(to * eased)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  })

  return value
}
