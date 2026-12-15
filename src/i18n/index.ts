import { createI18n } from 'vue-i18n'
import uz from './uz.json'
import en from './en.json'

export type Locale = 'uz' | 'en'
export const locales: Locale[] = ['uz', 'en']

export const i18n = createI18n({
  legacy: false,
  locale: 'uz',
  fallbackLocale: 'en',
  messages: { uz, en },
})
