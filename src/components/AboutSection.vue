<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/portfolio'
import SectionHeading from './SectionHeading.vue'
import StatCell from './StatCell.vue'
import PixelIcon from './PixelIcon.vue'

const { t } = useI18n()
</script>

<template>
  <section class="section overflow-hidden bg-lime text-coal">
    <div class="container-x">
      <SectionHeading index="01" :title="t('about.title')" dark />

      <div class="grid items-start gap-12 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <!-- pikselli avatar, qattiq soya bilan "3D" -->
        <div
          v-reveal="{ from: 'up' }"
          class="relative mx-auto aspect-square w-full max-w-[22rem] bg-coal text-lime shadow-[12px_12px_0_0_var(--color-sky-deep)] outline-2 outline-offset-[6px] outline-coal"
        >
          <div class="grid-bg absolute inset-0 opacity-30 [--line:#2c3027]" />
          <div class="relative grid size-full place-items-center">
            <PixelIcon name="face" :size="160" />
          </div>
          <span class="label absolute top-3 left-3 text-cream/60">{{ profile.initials }}.png</span>
          <span class="label absolute right-3 bottom-3 text-cream/60">128×128</span>
        </div>

        <div v-reveal="{ from: 'up', delay: 120 }">
          <p class="safe-text max-w-[62ch] text-lg leading-relaxed font-medium">{{ t('about.text1') }}</p>
          <p class="safe-text mt-5 max-w-[62ch] text-lg leading-relaxed text-coal/75">{{ t('about.text2') }}</p>
          <div class="mt-10 grid grid-cols-2 gap-1 border-2 border-coal bg-coal sm:grid-cols-4">
            <StatCell v-for="s in profile.stats" :key="s.key" :value="s.value" :suffix="s.suffix" :label="t(`about.stats.${s.key}`)" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
