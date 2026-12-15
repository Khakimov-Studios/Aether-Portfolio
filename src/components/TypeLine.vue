<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTypewriter } from '@/composables/useTypewriter'

// Alohida komponent: har 80 ms faqat shu qator yangilanadi, butun Hero emas
const { tm, rt } = useI18n()
const roles = computed(() => (tm('hero.roles') as unknown as Parameters<typeof rt>[0][]).map((r) => rt(r)))
const typed = useTypewriter(roles)
</script>

<template>
  <p class="mt-6 h-7 truncate font-mono text-lg font-semibold uppercase sm:text-xl">
    <span class="bg-lime px-1.5 text-coal">{{ typed }}</span><span class="ml-0.5 inline-block w-3 animate-pulse bg-lime">&nbsp;</span>
  </p>
</template>
