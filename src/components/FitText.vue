<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { scheduleFit } from '@/composables/fitScheduler'

/**
 * Matnni konteyner kengligiga avtomatik moslaydi: hech qachon qutidan chiqib ketmaydi.
 * Bir nechta qator berilsa, eng uzuni bo'yicha hammasi bir xil o'lchamda.
 * O'lchash umumiy rejalashtiruvchi orqali — sahifadagi barcha FitText'lar bitta kadrda.
 */
const props = withDefaults(defineProps<{ lines: string[]; suffix?: string; max?: number; min?: number }>(), {
  max: 160,
  min: 22,
})

const box = ref<HTMLElement | null>(null)
const inners = ref<HTMLElement[]>([])
const size = ref(props.max)
const wrap = ref(false)
let lastWidth = 0

const job = {
  read(): number | null {
    const w = box.value?.clientWidth
    if (!w || !inners.value.length) return null
    let widest = 0
    for (const el of inners.value) widest = Math.max(widest, el.scrollWidth)
    if (!widest) return null
    lastWidth = w
    // 0.9 — 3D soya va pikselli shrift uchun zaxira
    const next = Math.min(props.max, Math.max(props.min, Math.floor((size.value * w * 0.9) / widest)))
    wrap.value = next === props.min && (widest * next) / size.value > w
    return next
  },
  write(next: number) {
    if (next !== size.value) size.value = next
  },
}
const fit = () => scheduleFit(job)

let ro: ResizeObserver | null = null
onMounted(() => {
  // faqat kenglik o'zgarganda qayta o'lchaymiz
  ro = new ResizeObserver(([e]) => {
    const w = Math.round(e?.contentRect.width ?? 0)
    if (w && w !== lastWidth) fit()
  })
  if (box.value) ro.observe(box.value)
  document.fonts?.ready.then(fit)
})
onBeforeUnmount(() => ro?.disconnect())
watch(
  () => [props.lines.join('|'), props.suffix],
  () => {
    size.value = props.max
    fit()
  },
)
</script>

<template>
  <div ref="box" class="w-full overflow-hidden pr-[0.12em] pb-[0.12em]">
    <span
      v-for="(line, i) in lines"
      ref="inners"
      :key="i"
      class="block"
      :class="wrap ? 'safe-text w-auto' : 'w-max whitespace-nowrap'"
      :style="{ fontSize: `${size}px` }"
    >{{ line }}<span v-if="suffix && i === lines.length - 1" class="text-lime">{{ suffix }}</span></span>
  </div>
</template>
