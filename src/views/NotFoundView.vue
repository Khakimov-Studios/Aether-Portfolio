<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PixelIcon from '@/components/PixelIcon.vue'
const { t } = useI18n()
</script>

<template>
  <div class="grid-bg grid min-h-svh place-items-center text-center">
    <div class="container-x">
      <PixelIcon name="face" :size="96" class="mx-auto text-lime" />
      <p class="mt-6 font-pixel text-[clamp(5rem,20vw,12rem)] leading-none font-bold">404</p>
      <h1 class="label mt-4 text-mute">{{ t('notFound.title') }}</h1>
      <RouterLink to="/" class="btn-lime mt-10">{{ t('notFound.back') }}</RouterLink>
    </div>
  </div>
</template>
