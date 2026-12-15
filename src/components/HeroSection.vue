<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/portfolio'
import { useLocalized } from '@/composables/useLocalized'
import PixelGlobe from './PixelGlobe.vue'
import PixelField from './PixelField.vue'
import PixelIcon from './PixelIcon.vue'
import FitText from './FitText.vue'
import TypeLine from './TypeLine.vue'

const { t } = useI18n()
const l = useLocalized()
</script>

<template>
  <section class="grid-bg relative flex min-h-[max(100svh,820px)] flex-col overflow-hidden pt-16 sm:min-h-[max(100svh,980px)]">
    <PixelField />

    <!-- 3D pikselli globus: pastdan yarmi chiqib turadi -->
    <div
      v-reveal="{ from: 'up', delay: 200 }"
      class="absolute bottom-0 left-1/2 aspect-square w-[min(920px,140vw)] -translate-x-1/2 translate-y-[60%] sm:w-[min(920px,84vw)]"
    >
      <PixelGlobe />
    </div>

    <div class="container-x pointer-events-none relative z-10 flex-1 pt-8">
      <div class="label flex flex-wrap items-start justify-between gap-6 border-t border-lime/60 pt-4">
        <p class="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span class="whitespace-nowrap">Portfolio <span class="text-lime">× × ×</span></span>
          <span class="flex items-center gap-2 text-mute"><span class="size-2 shrink-0 animate-pulse bg-lime" />{{ t('hero.available') }}</span>
        </p>
        <p class="safe-text max-w-[26rem] whitespace-pre-line text-mute sm:text-right">{{ t('hero.statement') }}</p>
      </div>

      <p v-reveal="{ from: 'up', delay: 100 }" class="label mt-12 text-lime sm:mt-16">
        &gt; {{ t('hero.hello') }}
      </p>
      <h1
        v-reveal="{ from: 'left', delay: 150 }"
        class="mt-3 max-w-[64rem]"
      >
        <FitText :lines="[profile.lastName, `${profile.firstName}/`]" suffix="{" :max="140" class="extrude font-pixel leading-[0.9] font-bold uppercase" />
      </h1>
      <TypeLine />

      <div class="pointer-events-auto mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <RouterLink :to="{ path: '/', hash: '#projects' }" class="btn-lime">
          {{ t('hero.cta') }} <PixelIcon name="arrow" :size="14" />
        </RouterLink>
        <RouterLink :to="{ path: '/', hash: '#contact' }" class="font-pixel text-lg text-lime uppercase hover:underline">
          {{ '{' }}{{ t('hero.contact') }}{{ '}' }}
        </RouterLink>
      </div>
      <p class="label mt-8 flex items-center gap-2 text-mute"><PixelIcon name="pin" :size="12" /> {{ l(profile.location) }}</p>
    </div>

    <p class="relative z-10 mb-6 text-center"><span class="label bg-coal px-3 py-1.5 text-cream">← {{ t('hero.drag') }} →</span></p>
  </section>

  <!-- lime lenta -->
  <div v-pause class="relative z-10 overflow-hidden border-y-2 border-coal bg-lime py-4 text-coal">
    <div class="marquee flex w-max gap-10 font-pixel text-2xl font-bold whitespace-nowrap uppercase sm:text-3xl">
      <template v-for="n in 2" :key="n">
        <span v-for="w in ['TypeScript', 'JavaScript', 'Kotlin', 'Bun', 'NestJS', 'Angular', 'Expo', 'Jetpack Compose', t('marquee')]" :key="`${n}-${w}`" class="flex items-center gap-10">
          {{ w }} <PixelIcon name="star" :size="22" />
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  animation: marquee 30s linear infinite;
  will-change: transform;
}
@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}
</style>
