<script setup lang="ts">
import type { ProjectCover } from '@/data/portfolio'
import CoverIsland from './covers/CoverIsland.vue'
import CoverSnow from './covers/CoverSnow.vue'
import CoverNasiya from './covers/CoverNasiya.vue'

defineProps<{ cover: ProjectCover }>()
const map = { island: CoverIsland, snow: CoverSnow, nasiya: CoverNasiya }
</script>

<template>
  <div v-pause class="size-full"><component :is="map[cover]" /></div>
</template>
