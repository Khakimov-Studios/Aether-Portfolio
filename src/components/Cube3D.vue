<script setup lang="ts">
/** CSS 3D kub: yuzlarida tilning qisqa nomi. Doimiy aylanadi, ustiga kelinsa tezlashadi. */
defineProps<{ label: string; size?: number; delay?: number }>()
</script>

<template>
  <div v-pause class="scene" :style="{ '--s': `${size ?? 120}px` }">
    <div class="cube" :style="{ animationDelay: `${-(delay ?? 0)}s` }">
      <div class="face front bg-lime text-coal">{{ label }}</div>
      <div class="face back bg-coal text-lime">{{ label }}</div>
      <div class="face right bg-sky text-coal">{{ label }}</div>
      <div class="face left bg-sky-deep text-cream">{{ label }}</div>
      <div class="face top bg-lime-deep text-coal">{{ label }}</div>
      <div class="face bottom bg-coal text-sky">{{ label }}</div>
    </div>
  </div>
</template>

<style scoped>
.scene {
  width: var(--s);
  height: var(--s);
  perspective: calc(var(--s) * 5);
}
.cube {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  animation: spin 14s linear infinite;
}
.scene:hover .cube {
  animation-duration: 3s;
}
.face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border: 3px solid #0d0f0b;
  font-family: var(--font-pixel);
  font-weight: 700;
  font-size: calc(var(--s) * 0.34);
}
.front { transform: translateZ(calc(var(--s) / 2)); }
.back { transform: rotateY(180deg) translateZ(calc(var(--s) / 2)); }
.right { transform: rotateY(90deg) translateZ(calc(var(--s) / 2)); }
.left { transform: rotateY(-90deg) translateZ(calc(var(--s) / 2)); }
.top { transform: rotateX(90deg) translateZ(calc(var(--s) / 2)); }
.bottom { transform: rotateX(-90deg) translateZ(calc(var(--s) / 2)); }
@keyframes spin {
  from { transform: rotateX(-24deg) rotateY(0deg); }
  to { transform: rotateX(-24deg) rotateY(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .cube { animation: none; transform: rotateX(-24deg) rotateY(-35deg); }
}
</style>
