<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Project } from '@/data/portfolio'
import { useLocalized } from '@/composables/useLocalized'
import { useTilt } from '@/composables/useTilt'
import PixelIcon from './PixelIcon.vue'
import ProjectCover from './ProjectCover.vue'

defineProps<{ project: Project }>()
const { t } = useI18n()
const l = useLocalized()
const el = ref<HTMLElement | null>(null)
useTilt(el, 8)
</script>

<template>
  <div ref="el" class="h-full transition-transform duration-200 ease-out [transform-style:preserve-3d]">
    <article class="card lift group flex h-full flex-col">
      <RouterLink :to="{ name: 'project', params: { slug: project.slug } }" class="relative block aspect-[16/9] overflow-hidden border-b border-line">
        <ProjectCover :cover="project.cover" />
        <span v-if="project.openSource" class="label absolute bottom-3 left-3 bg-sky px-2 py-1 text-coal">{{ t('projects.open') }}</span>
        <span class="label absolute right-3 bottom-3 bg-coal px-2 py-1 text-cream">{{ project.year }}</span>
      </RouterLink>

      <div class="flex flex-1 flex-col p-5 sm:p-6">
        <div class="flex items-center gap-3">
          <span class="grid size-9 shrink-0 place-items-center bg-lime text-coal"><PixelIcon :name="project.icon" :size="16" /></span>
          <h3 class="safe-text font-pixel text-2xl leading-tight uppercase">{{ project.title }}</h3>
        </div>
        <p class="safe-text mt-5 font-semibold">{{ l(project.tagline) }}</p>
        <p class="safe-text mt-3 flex-1 text-sm leading-relaxed text-mute">{{ l(project.summary) }}</p>
        <div class="mt-5 flex flex-wrap gap-1.5">
          <span v-for="p in project.platforms" :key="p" class="chip border-sky/50 text-sky">{{ p }}</span>
          <span v-for="s in project.stack.slice(0, 3)" :key="s" class="chip">{{ s }}</span>
        </div>
        <div class="label mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
          <RouterLink :to="{ name: 'project', params: { slug: project.slug } }" class="text-lime hover:underline">{{ '{' }}{{ t('projects.details') }}{{ '}' }}</RouterLink>
          <a v-if="project.downloadUrl" :href="project.downloadUrl" target="_blank" rel="noopener" class="hover:text-lime">{{ t('projects.download') }} ↓</a>
          <a v-if="project.codeUrl" :href="project.codeUrl" target="_blank" rel="noopener" class="hover:text-lime">{{ t('projects.code') }} ↗</a>
        </div>
      </div>
    </article>
  </div>
</template>
