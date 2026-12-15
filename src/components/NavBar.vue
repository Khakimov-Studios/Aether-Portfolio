<script setup lang="ts">
import { ref, computed } from 'vue'
import { useWindowScroll, onClickOutside } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import { Moon, Sun, Menu, X } from 'lucide-vue-next'
import { useSettingsStore } from '@/stores/settings'
import { locales } from '@/i18n'
import { profile } from '@/data/portfolio'

const { t } = useI18n()
const settings = useSettingsStore()
const { y } = useWindowScroll()
const scrolled = computed(() => y.value > 20)
const open = ref(false)
const menuRef = ref<HTMLElement | null>(null)
onClickOutside(menuRef, () => (open.value = false))

const links = ['about', 'skills', 'projects', 'contact'] as const
const nextLocale = () => {
  const i = locales.indexOf(settings.locale)
  settings.locale = locales[(i + 1) % locales.length] ?? 'uz'
}
</script>

<template>
  <header
    ref="menuRef"
    class="fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200"
    :class="scrolled ? 'border-line bg-bg' : 'border-transparent bg-transparent'"
  >
    <nav class="container-x flex h-16 items-center justify-between gap-4">
      <RouterLink to="/" class="flex items-center gap-3">
        <span class="grid size-9 place-items-center bg-lime font-pixel text-sm font-bold text-coal">{{ profile.initials }}</span>
        <span class="label hidden sm:inline">{{ profile.name }} <span class="text-lime">× × ×</span></span>
      </RouterLink>

      <ul class="hidden items-center gap-6 md:flex">
        <li v-for="link in links" :key="link">
          <RouterLink :to="{ path: '/', hash: `#${link}` }" class="label group relative py-2 hover:text-lime">
            <span class="text-lime opacity-0 transition group-hover:opacity-100">{</span>{{ t(`nav.${link}`) }}<span class="text-lime opacity-0 transition group-hover:opacity-100">}</span>
          </RouterLink>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <button class="label h-9 border border-line px-3 hover:border-lime hover:text-lime" aria-label="Change language" @click="nextLocale">
          {{ settings.locale }}
        </button>
        <button class="grid size-9 place-items-center border border-line hover:border-lime hover:text-lime" aria-label="Toggle theme" @click="settings.toggleDark()">
          <Sun v-if="settings.isDark" :size="16" />
          <Moon v-else :size="16" />
        </button>
        <button class="grid size-9 place-items-center border border-line md:hidden" aria-label="Menu" @click="open = !open">
          <X v-if="open" :size="16" />
          <Menu v-else :size="16" />
        </button>
      </div>
    </nav>

    <ul v-if="open" class="border-t border-line bg-bg md:hidden">
      <li v-for="(link, i) in links" :key="link">
        <RouterLink
          :to="{ path: '/', hash: `#${link}` }"
          class="container-x flex items-center justify-between border-b border-line py-4 font-pixel text-lg uppercase hover:bg-lime hover:text-coal"
          @click="open = false"
        >
          {{ t(`nav.${link}`) }} <span class="label">0{{ i + 1 }}</span>
        </RouterLink>
      </li>
    </ul>
  </header>
</template>
