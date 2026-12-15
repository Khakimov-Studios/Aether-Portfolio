<script setup lang="ts">
import FitText from './FitText.vue'
defineProps<{ title: string; subtitle?: string; index: string; dark?: boolean }>()
</script>

<template>
  <header class="mb-14">
    <div v-reveal="{ from: 'left' }">
      <FitText :lines="[`${title}/`]" suffix="{" :max="150" class="extrude font-pixel leading-[0.9] font-bold uppercase" :class="dark && '[&_.text-lime]:text-sky-deep'" />
    </div>
    <div class="mt-6 grid gap-4 border-t pt-4 sm:grid-cols-[1fr_minmax(0,28rem)]" :class="dark ? 'border-coal/30' : 'border-line'">
      <p class="label flex items-center gap-3">
        <span>{{ index }}</span>
        <span :class="dark ? 'text-coal' : 'text-lime'">× × ×</span>
      </p>
      <p v-if="subtitle" class="label safe-text leading-relaxed sm:text-right" :class="dark ? 'text-coal/70' : 'text-mute'">{{ subtitle }}</p>
    </div>
  </header>
</template>
