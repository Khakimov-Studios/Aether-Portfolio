<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'

/**
 * Bo'limni keyinroq chizadi: birinchi ekran tez ochilishi uchun.
 * • ekranga yaqinlashsa — darhol;
 * • aks holda brauzer bo'sh qolganda, navbat bilan (har biri alohida qisqa vazifa).
 * Shunda kuchsiz telefonda ham sahifa bir lahza ham qotmaydi.
 */
const props = defineProps<{ id: string; minHeight?: string }>()
const root = ref<HTMLElement | null>(null)
const ready = ref(!!useRoute().hash) // bo'limga havola bilan kelinsa — hammasi darhol
let io: IntersectionObserver | null = null

type Idle = (cb: () => void, opts?: { timeout: number }) => number
const idle: Idle = (window as unknown as { requestIdleCallback?: Idle }).requestIdleCallback ?? ((cb) => window.setTimeout(cb, 1))

// umumiy navbat: bo'limlar ketma-ket, har biri o'z vazifasida
const queue: (() => void)[] = ((window as unknown as { __lazyQ?: (() => void)[] }).__lazyQ ??= [])
let running = false
function pump() {
  if (running) return
  const next = queue.shift()
  if (!next) return
  running = true
  idle(
    () => {
      next()
      running = false
      pump()
    },
    { timeout: 600 },
  )
}

const show = () => {
  ready.value = true
  io?.disconnect()
}

onMounted(() => {
  if (ready.value) return
  io = new IntersectionObserver(([e]) => e?.isIntersecting && show(), { rootMargin: '800px 0px' })
  if (root.value) io.observe(root.value)
  queue.push(show)
  pump()
})
onBeforeUnmount(() => io?.disconnect())
void props
</script>

<template>
  <div :id="id" ref="root" :style="ready ? undefined : { minHeight: minHeight ?? '100vh' }">
    <slot v-if="ready" />
  </div>
</template>
