<script setup lang="ts">
import { computed } from 'vue'
import { pixelIcons, type PixelIconName } from './pixel-icons'

const props = defineProps<{ name: PixelIconName; size?: number }>()
const cells = computed(() =>
  pixelIcons[props.name].flatMap((row, y) => [...row].flatMap((c, x) => (c === '#' ? [{ x, y }] : []))),
)
</script>

<template>
  <svg
    :width="size ?? 16"
    :height="size ?? 16"
    viewBox="0 0 8 8"
    shape-rendering="crispEdges"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect v-for="c in cells" :key="`${c.x}-${c.y}`" :x="c.x" :y="c.y" width="1" height="1" />
  </svg>
</template>
