<script setup lang="ts">
import { computed } from 'vue'
import { useWindowScroll } from '@vueuse/core'
import PixelIcon from './PixelIcon.vue'

const { y } = useWindowScroll()
const show = computed(() => y.value > 600) // faqat chegarani kesib o'tganda qayta chiziladi
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <Transition enter-from-class="opacity-0 translate-y-4" leave-to-class="opacity-0 translate-y-4" enter-active-class="transition duration-200" leave-active-class="transition duration-200">
    <button v-if="show" class="btn-lime fixed right-5 bottom-5 z-40 size-12 border-2 border-coal !p-0" aria-label="Back to top" @click="toTop">
      <PixelIcon name="arrow" :size="20" class="-rotate-90" />
    </button>
  </Transition>
</template>
