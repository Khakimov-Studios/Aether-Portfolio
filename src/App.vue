<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSettingsStore } from '@/stores/settings'
import NavBar from '@/components/NavBar.vue'
import FooterBar from '@/components/FooterBar.vue'
import ScrollProgress from '@/components/ScrollProgress.vue'
import BackToTop from '@/components/BackToTop.vue'

useSettingsStore() // tema va tilni ishga tushiradi

// Birinchi ochilishda sahifa animatsiyasi kerak emas (tezroq ochiladi), keyingi o'tishlarda — bor
const animate = ref(false)
const router = useRouter()
router.isReady().then(() => setTimeout(() => (animate.value = true), 0))
</script>

<template>
  <ScrollProgress />
  <NavBar />
  <main class="relative overflow-x-clip">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in" :css="animate">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <FooterBar />
  <BackToTop />
</template>

<style>
/* sahifa almashinuvi: pikselli "zinapoya" */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.35s steps(5), transform 0.35s steps(5);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(24px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-24px);
}
</style>
