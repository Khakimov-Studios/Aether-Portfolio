import { useI18n } from 'vue-i18n'
import type { LocalizedText } from '@/data/portfolio'
import type { Locale } from '@/i18n'

export function useLocalized() {
  const { locale } = useI18n()
  return (text: LocalizedText) => text[locale.value as Locale] ?? text.en
}
