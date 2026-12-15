<script setup lang="ts">
// Fonga sochilgan kataklar: 260 ta alohida element o'rniga 3 ta <path> (tezroq chiziladi)
const CELL = 32
let seed = 7
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const groups: string[] = ['', '', '']
for (let i = 0; i < 260; i++) {
  const x = Math.floor(rand() * 48) * CELL
  const y = Math.floor(rand() * 30) * CELL
  groups[Math.floor(rand() * 3)] += `M${x} ${y}h${CELL}v${CELL}h-${CELL}z`
}
const opacities = [0.3, 0.55, 0.85]
</script>

<template>
  <svg class="pointer-events-none absolute inset-0 size-full" viewBox="0 0 1536 960" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path v-for="(d, i) in groups" :key="i" :d="d" fill="var(--line)" :opacity="opacities[i]" />
  </svg>
</template>
