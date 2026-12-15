import { defineStore } from 'pinia'
import { useDark, useToggle, useStorage } from '@vueuse/core'
import { watch } from 'vue'
import { i18n, type Locale } from '@/i18n'

export const useSettingsStore = defineStore('settings', () => {
  const isDark = useDark({ initialValue: 'dark' })
  const toggleDark = useToggle(isDark)
  const locale = useStorage<Locale>('locale', 'uz')

  watch(
    locale,
    (value) => {
      i18n.global.locale.value = value
      document.documentElement.lang = value
    },
    { immediate: true },
  )

  return { isDark, toggleDark, locale }
})
