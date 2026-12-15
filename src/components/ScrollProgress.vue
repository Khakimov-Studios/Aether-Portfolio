<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Bitta element, transform bilan (GPU) — scroll paytida Vue qayta chizmaydi
const bar = ref<HTMLElement | null>(null)
let raf = 0
const update = () => {
  raf = 0
  const max = document.documentElement.scrollHeight - innerHeight
  const p = max > 0 ? Math.min(scrollY / max, 1) : 0
  // 40 ta qadam — pikselli ko'rinish
  if (bar.value) bar.value.style.transform = `scaleX(${Math.round(p * 40) / 40})`
}
const onScroll = () => {
  if (!raf) raf = requestAnimationFrame(update)
}
onMounted(() => {
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('resize', onScroll, { passive: true })
  update()
})
onBeforeUnmount(() => {
  removeEventListener('scroll', onScroll)
  removeEventListener('resize', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div
    ref="bar"
    class="fixed inset-x-0 top-0 z-[60] h-1 origin-left"
    style="transform: scaleX(0); background: repeating-linear-gradient(90deg, var(--color-lime) 0 calc(2.5% - 1px), transparent calc(2.5% - 1px) 2.5%)"
    aria-hidden="true"
  />
</template>
