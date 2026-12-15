import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import VueI18n from '@intlify/unplugin-vue-i18n/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode }) => ({
  base: mode === 'artifact' ? './' : '/',
  plugins: [
    vue(),
    tailwindcss(),
    // tarjimalar build paytida kompilyatsiya qilinadi — brauzerga kompilyator yuborilmaydi
    VueI18n({ include: [fileURLToPath(new URL('./src/i18n/*.json', import.meta.url))], runtimeOnly: true, compositionOnly: true, fullInstall: false }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
}))
