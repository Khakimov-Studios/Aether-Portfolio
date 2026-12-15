<script setup lang="ts">
import { ref } from 'vue'
import { useCountUp } from '@/composables/useCountUp'

const props = defineProps<{ value: number; suffix?: string; label: string }>()
const el = ref<HTMLElement | null>(null)
const count = useCountUp(el, props.value)
</script>

<template>
  <div ref="el" class="safe-text bg-coal p-5 text-cream">
    <p class="font-pixel text-[clamp(1.75rem,3.2vw,2.5rem)] leading-none font-bold text-lime">{{ count }}{{ suffix }}</p>
    <p class="label mt-3 text-cream/70">{{ label }}</p>
  </div>
</template>
