<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { languages, stackGroups } from '@/data/portfolio'
import SectionHeading from './SectionHeading.vue'
import LangCard from './LangCard.vue'
import PixelIcon from './PixelIcon.vue'

const { t } = useI18n()
</script>

<template>
  <section class="section grid-bg overflow-hidden">
    <div class="container-x">
      <SectionHeading index="02" :title="t('skills.title')" :subtitle="t('skills.subtitle')" />

      <!-- 3 til: aylanadigan 3D kublar -->
      <p class="label mb-6 text-lime">// {{ t('skills.langs') }}</p>
      <div class="grid gap-6 md:grid-cols-3">
        <div
          v-for="(lang, i) in languages"
          :key="lang.code"
          v-reveal="{ from: 'up', delay: i * 120 }"
        >
          <LangCard :lang="lang" :delay="i * 4" />
        </div>
      </div>

      <!-- ekotizim: framework guruhlari -->
      <div class="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(g, i) in stackGroups"
          :key="g.area"
          v-reveal="{ from: 'up', delay: i * 80 }"
          class="bg-bg p-6"
          :class="i === 0 && 'lg:col-span-2'"
        >
          <div class="flex items-center gap-3">
            <span class="grid size-9 shrink-0 place-items-center bg-lime text-coal"><PixelIcon :name="g.icon" :size="16" /></span>
            <h3 class="safe-text font-pixel text-xl uppercase">{{ t(`skills.areas.${g.area}`) }}</h3>
            <span class="label ml-auto text-mute">{{ g.items.length }}</span>
          </div>
          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="item in g.items"
              :key="item"
              class="border border-line bg-card px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-sky hover:text-sky"
            >{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
