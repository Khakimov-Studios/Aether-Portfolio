<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTitle } from '@vueuse/core'
import { projects } from '@/data/portfolio'
import { useLocalized } from '@/composables/useLocalized'
import PixelIcon from '@/components/PixelIcon.vue'
import FitText from '@/components/FitText.vue'
import ProjectCover from '@/components/ProjectCover.vue'
import NotFoundView from './NotFoundView.vue'

const props = defineProps<{ slug: string }>()
const { t } = useI18n()
const l = useLocalized()

const index = computed(() => projects.findIndex((p) => p.slug === props.slug))
const project = computed(() => projects[index.value])
const next = computed(() => projects[(index.value + 1) % projects.length])
useTitle(computed(() => (project.value ? `${project.value.title} — Aether-Portfolio` : 'Aether-Portfolio')))
</script>

<template>
  <NotFoundView v-if="!project" />
  <article v-else class="overflow-hidden pt-24 pb-24">
    <div class="container-x">
      <RouterLink :to="{ path: '/', hash: '#projects' }" class="label inline-flex items-center gap-2 text-mute hover:text-lime">
        <PixelIcon name="arrow" :size="12" class="rotate-180" /> {{ t('projects.back') }}
      </RouterLink>

      <h1 v-reveal="{ from: 'left' }" class="mt-8">
        <FitText :lines="[`${project.title}/`]" suffix="{" :max="170" class="extrude font-pixel leading-[0.9] font-bold uppercase" />
      </h1>
      <p class="safe-text mt-6 max-w-[60ch] text-xl font-semibold">{{ l(project.tagline) }}</p>
      <div class="label mt-6 flex flex-wrap justify-between gap-4 border-t border-line pt-4 text-mute">
        <span>{{ project.platforms.join(' · ') }} <span class="text-lime">× × ×</span></span>
        <span>{{ project.year }}</span>
      </div>
    </div>

    <div class="container-x mt-10">
      <div
        v-reveal="{ from: 'up', delay: 150 }"
        class="aspect-[16/9] max-h-[34rem] w-full overflow-hidden border-2 border-coal shadow-[10px_10px_0_0_var(--color-lime)] dark:border-line"
      >
        <ProjectCover :cover="project.cover" />
      </div>
    </div>

    <div class="container-x mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div class="min-w-0">
        <p class="safe-text max-w-[65ch] text-lg leading-relaxed">{{ l(project.description) }}</p>
        <h2 class="mt-14 mb-6 font-pixel text-3xl uppercase">{{ t('projects.features') }}</h2>
        <ul class="grid gap-3">
          <li v-for="(f, i) in project.features" :key="f.en" class="card flex items-start gap-4 p-4">
            <span class="font-pixel text-lg leading-none text-lime">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="safe-text text-sm leading-relaxed">{{ l(f) }}</span>
          </li>
        </ul>
      </div>

      <aside class="card h-fit p-6 lg:sticky lg:top-24">
        <dl class="space-y-6">
          <div>
            <dt class="label text-mute">{{ t('projects.year') }}</dt>
            <dd class="mt-1 font-pixel text-2xl text-lime">{{ project.year }}</dd>
          </div>
          <div>
            <dt class="label text-mute">{{ t('projects.platforms') }}</dt>
            <dd class="mt-2 flex flex-wrap gap-1.5">
              <span v-for="p in project.platforms" :key="p" class="chip border-sky/50 text-sky">{{ p }}</span>
            </dd>
          </div>
          <div>
            <dt class="label text-mute">{{ t('projects.stack') }}</dt>
            <dd class="mt-2 flex flex-wrap gap-1.5">
              <span v-for="s in project.stack" :key="s" class="chip">{{ s }}</span>
            </dd>
          </div>
        </dl>
        <div v-if="project.downloadUrl || project.codeUrl" class="mt-8 flex flex-col gap-3">
          <a v-if="project.downloadUrl" :href="project.downloadUrl" target="_blank" rel="noopener" class="btn-lime">{{ t('projects.download') }} ↓</a>
          <a v-if="project.codeUrl" :href="project.codeUrl" target="_blank" rel="noopener" class="btn-line">GitHub ↗</a>
        </div>
      </aside>
    </div>

    <div class="container-x mt-20">
      <RouterLink
        v-if="next && next.slug !== project.slug"
        :to="{ name: 'project', params: { slug: next.slug } }"
        class="group flex items-center justify-between gap-6 bg-lime p-6 text-coal sm:p-8"
      >
        <div class="min-w-0">
          <p class="label opacity-70">Next ×××</p>
          <p class="safe-text mt-2 font-pixel text-3xl uppercase sm:text-5xl">{{ next.title }}</p>
        </div>
        <PixelIcon name="arrow" :size="40" class="shrink-0 transition group-hover:translate-x-2" />
      </RouterLink>
    </div>
  </article>
</template>
