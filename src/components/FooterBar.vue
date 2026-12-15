<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/portfolio'
import SocialIcon from './SocialIcon.vue'
import FitText from './FitText.vue'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-lime text-coal">
    <div class="container-x py-10">
      <FitText :lines="[`${profile.lastName}/`]" suffix="{" :max="120" class="font-pixel leading-none font-bold uppercase [&_.text-lime]:text-sky-deep" />
      <div class="mt-8 flex flex-col items-start justify-between gap-6 border-t border-coal/30 pt-6 sm:flex-row sm:items-center">
        <p class="label safe-text">© {{ year }} {{ profile.name }} — {{ t('footer.rights') }}</p>
        <div class="flex items-center gap-5">
          <a v-for="s in profile.socials" :key="s.label" :href="s.url" target="_blank" rel="noopener" :aria-label="s.label" class="transition hover:-translate-y-1">
            <SocialIcon :icon="s.icon" :size="18" />
          </a>
        </div>
        <p class="label">{{ t('footer.built') }}</p>
      </div>
    </div>
  </footer>
</template>
