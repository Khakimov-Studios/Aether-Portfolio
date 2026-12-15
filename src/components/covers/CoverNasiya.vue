<script setup lang="ts">
// Nasiya: pikselli telefon, ichida ro'yxat qatorlari navbat bilan paydo bo'ladi
const rows = [70, 52, 84, 60, 44]
</script>

<template>
  <div class="grid-bg relative grid size-full place-items-center overflow-hidden bg-bg">
    <div class="phone relative flex h-[84%] aspect-[9/16] flex-col border-[3px] border-coal bg-coal p-[3%] shadow-[8px_8px_0_0_var(--color-sky)] dark:border-ink/20">
      <div class="mx-auto mb-[6%] h-[3%] w-[30%] bg-ink/20" />
      <div class="flex flex-1 flex-col gap-[5%] bg-card p-[7%]">
        <div class="h-[9%] w-[55%] bg-lime" />
        <div v-for="(w, i) in rows" :key="i" class="row flex h-[9%] items-center gap-[6%]" :style="{ animationDelay: `${i * 0.35}s` }">
          <span class="aspect-square h-full bg-sky" />
          <span class="h-[45%] bg-line" :style="{ width: `${w}%` }" />
        </div>
      </div>
      <span class="absolute right-[10%] bottom-[8%] grid aspect-square w-[22%] place-items-center bg-lime font-pixel text-coal">+</span>
    </div>
  </div>
</template>

<style scoped>
.row {
  opacity: 0;
  animation: appear 4.5s steps(3) infinite;
}
@keyframes appear {
  0%, 8% { opacity: 0; transform: translateX(-12%); }
  18%, 85% { opacity: 1; transform: none; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .row { opacity: 1; animation: none; }
}
</style>
