import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import { i18n } from './i18n'
import { vReveal, vPause } from './directives/reveal'

// Shriftlar sayt ichida: tashqi so'rov yo'q, faqat lotin harflari (kichik fayllar)
import '@fontsource/silkscreen/latin-400.css'
import '@fontsource/silkscreen/latin-700.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-700.css'
import './assets/main.css'

createApp(App)
  .use(createPinia())
  .use(router)
  .use(i18n)
  .directive('reveal', vReveal)
  .directive('pause', vPause)
  .mount('#app')
