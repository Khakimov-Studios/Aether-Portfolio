<script setup lang="ts">
import { ref } from 'vue'
import type { Language } from '@/data/portfolio'
import { useLocalized } from '@/composables/useLocalized'
import { useTilt } from '@/composables/useTilt'
import Cube3D from './Cube3D.vue'

defineProps<{ lang: Language; delay?: number }>()
const l = useLocalized()
const el = ref<HTMLElement | null>(null)
useTilt(el, 12)
</script>

<template>
  <div ref="el" class="h-full transition-transform duration-200 ease-out">
    <div class="card lift flex h-full flex-col items-center p-8 text-center">
      <div class="grid h-44 place-items-center">
        <Cube3D :label="lang.code" :size="112" :delay="delay" />
      </div>
      <h3 class="safe-text mt-6 font-pixel text-3xl uppercase">{{ lang.name }}</h3>
      <p class="safe-text mt-3 text-sm text-mute">{{ l(lang.note) }}</p>
    </div>
  </div>
</template>
