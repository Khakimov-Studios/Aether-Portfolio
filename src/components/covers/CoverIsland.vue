<script setup lang="ts">
// Bun Island: ish stoli tepasidagi orolcha vaqti-vaqti bilan ochilib, taymer va musiqani ko'rsatadi
</script>

<template>
  <div class="grid-bg relative size-full overflow-hidden bg-bg [container-type:size]">
    <!-- GNOME paneli -->
    <div class="absolute inset-x-0 top-0 h-[11%] border-b-2 border-line bg-card" />
    <div class="island absolute top-[3%] left-1/2 flex -translate-x-1/2 items-center justify-between overflow-hidden border-2 border-lime bg-[#050605] text-cream shadow-[4px_4px_0_0_var(--color-sky-deep)]">
      <span class="dot size-[0.6em] shrink-0 bg-lime" />
      <span class="content flex flex-1 items-center justify-between gap-[0.8em] px-[0.8em]">
        <span class="font-pixel text-[1.4em] leading-none text-lime">25:00</span>
        <span class="flex h-[1.4em] items-end gap-[0.18em]">
          <span v-for="i in 5" :key="i" class="bar w-[0.3em] bg-sky" :style="{ animationDelay: `${i * -0.17}s` }" />
        </span>
      </span>
    </div>
    <!-- oynalar -->
    <div class="absolute top-[34%] left-[10%] h-[50%] w-[44%] border-2 border-line bg-card">
      <div class="h-[14%] border-b-2 border-line bg-line/60" />
    </div>
    <div class="absolute top-[46%] left-[46%] h-[44%] w-[44%] border-2 border-line bg-card shadow-[6px_6px_0_0_var(--color-lime)]">
      <div class="h-[16%] border-b-2 border-line bg-line/60" />
      <div class="space-y-[6%] p-[6%]">
        <div class="h-[0.5em] w-3/4 bg-line" />
        <div class="h-[0.5em] w-1/2 bg-line" />
        <div class="h-[0.5em] w-2/3 bg-sky/50" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.island {
  font-size: clamp(8px, 2.6cqw, 26px);
  height: 2.6em;
  padding: 0 0.9em;
  animation: grow 6s steps(8) infinite;
}
.content {
  animation: show 6s steps(4) infinite;
}
.bar {
  height: 30%;
  animation: eq 0.9s steps(4) infinite alternate;
}
@keyframes grow {
  0%, 15% { width: 26%; height: 2.4em; }
  30%, 75% { width: 66%; height: 4.6em; }
  90%, 100% { width: 26%; height: 2.4em; }
}
@keyframes show {
  0%, 25% { opacity: 0; }
  32%, 72% { opacity: 1; }
  80%, 100% { opacity: 0; }
}
@keyframes eq {
  to { height: 100%; }
}
</style>
