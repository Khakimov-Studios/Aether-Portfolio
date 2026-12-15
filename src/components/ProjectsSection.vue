<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { projects, type ProjectCategory } from '@/data/portfolio'
import SectionHeading from './SectionHeading.vue'
import ProjectCard from './ProjectCard.vue'

const { t } = useI18n()
const filters: (ProjectCategory | 'all')[] = ['all', 'desktop', 'mobile']
const active = ref<ProjectCategory | 'all'>('all')
const filtered = computed(() => projects.filter((p) => active.value === 'all' || p.category === active.value))
const count = (f: ProjectCategory | 'all') => (f === 'all' ? projects.length : projects.filter((p) => p.category === f).length)
</script>

<template>
  <section class="section overflow-hidden">
    <div class="container-x">
      <SectionHeading index="03" :title="t('projects.title')" :subtitle="t('projects.subtitle')" />

      <div class="mb-10 flex flex-wrap gap-2">
        <button
          v-for="f in filters"
          :key="f"
          class="label border px-4 py-2.5 transition"
          :class="active === f ? 'border-lime bg-lime text-coal' : 'border-line hover:border-lime hover:text-lime'"
          @click="active = f"
        >
          [ {{ f === 'all' ? t('projects.all') : t(`projects.cats.${f}`) }} · {{ count(f) }} ]
        </button>
      </div>

      <TransitionGroup tag="div" name="list" class="relative grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        <ProjectCard v-for="p in filtered" :key="p.slug" :project="p" />
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.3s steps(4);
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(24px);
}
.list-leave-active {
  position: absolute;
}
</style>
