import { onMounted, onBeforeUnmount, type Ref } from 'vue'

/**
 * Sichqonchaga qarab 3D egilish.
 * Faqat elementning o'zidagi hodisalarni tinglaydi, uslubni to'g'ridan-to'g'ri yozadi (Vue reaktivligisiz)
 * va har kadrda ko'pi bilan bir marta yangilaydi. Sensorli ekranlarda o'chiq.
 */
export function useTilt(el: Ref<HTMLElement | null>, max = 10) {
  let rect: DOMRect | null = null
  let raf = 0
  let px = 0
  let py = 0

  const apply = () => {
    raf = 0
    const node = el.value
    if (!node || !rect) return
    const rx = (0.5 - (py - rect.top) / rect.height) * max
    const ry = ((px - rect.left) / rect.width - 0.5) * max
    node.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
  }
  const onEnter = () => (rect = el.value?.getBoundingClientRect() ?? null)
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    px = e.clientX
    py = e.clientY
    if (!raf) raf = requestAnimationFrame(apply)
  }
  const onLeave = () => {
    cancelAnimationFrame(raf)
    raf = 0
    rect = null
    if (el.value) el.value.style.transform = ''
  }

  onMounted(() => {
    const node = el.value
    if (!node || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    node.addEventListener('pointerenter', onEnter)
    node.addEventListener('pointermove', onMove, { passive: true })
    node.addEventListener('pointerleave', onLeave)
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    const node = el.value
    node?.removeEventListener('pointerenter', onEnter)
    node?.removeEventListener('pointermove', onMove)
    node?.removeEventListener('pointerleave', onLeave)
  })
}
