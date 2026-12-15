# 🚀 Super Portfolio — Vue 3 + TypeScript + Bun

Zamonaviy, animatsiyali, ikki tilli (UZ/EN) portfolio sayt.

## ⚡ Ishga tushirish

```bash
bun install      # kutubxonalarni o'rnatish
bun run dev      # http://localhost:5173
bun run build    # tekshiruv (vue-tsc) + production build → dist/
bun run preview  # build natijasini ko'rish
```

## 🧰 Texnologiyalar

| Kutubxona | Vazifasi |
|---|---|
| **Vue 3** (`<script setup>`) | UI framework |
| **TypeScript** (strict) | Tiplar |
| **Bun** | Paket menejeri va runtime |
| **Vite** | Dev server / bundler |
| **Tailwind CSS v4** | Stil |
| **Vue Router** | Sahifalar (`/`, `/projects/:slug`, 404) |
| **Pinia** | Holat (tema, til) |
| **VueUse** | Dark mode, sichqoncha, scroll, clipboard, debounce |
| **@vueuse/motion** | Scroll animatsiyalari |
| **vue-i18n** | O'zbek / Ingliz tillari |
| **Zod** | Aloqa formasini tekshirish |
| **lucide-vue-next** | Ikonkalar |

## ✨ Imkoniyatlar

- 🌗 Qorong'i/yorug' tema (saqlanadi)
- 🌍 UZ / EN tillari
- ⌨️ Typewriter effekti, suzuvchi kod kartasi, animatsion fon
- 📊 Sanovchi statistika, animatsion skill progress, cheksiz lenta
- 🃏 3D egiladigan loyiha kartalari, filtr + qidiruv
- 📄 Har bir loyiha uchun alohida sahifa
- 🕒 Tajriba timeline
- ✉️ Zod validatsiyali aloqa formasi, emailni bir bosishda nusxalash
- 📱 To'liq responsive, scroll progress, "tepaga" tugmasi, kursor nuri
- ♿ `prefers-reduced-motion` ni hurmat qiladi

## ✏️ O'zingizniki qilish

1. **`src/data/portfolio.ts`**: ism, email, ijtimoiy tarmoqlar, skill'lar, loyihalar, tajriba.
2. **`src/i18n/uz.ts`, `en.ts`**: sayt matnlari.
3. **`src/components/ContactSection.vue`**: `submit()` ichidagi TODO ni haqiqiy backend'ga ulang (Formspree, Telegram Bot API va h.k.).
4. Ranglar: **`src/assets/main.css`** → `@theme` bloki.

## 📁 Tuzilma

```
src/
├─ assets/main.css        # Tailwind + tema
├─ components/            # Bo'limlar va UI komponentlar
├─ composables/           # useTypewriter, useCountUp, useLocalized
├─ data/portfolio.ts      # Barcha kontent (tiplangan)
├─ i18n/                  # Tarjimalar
├─ router/                # Marshrutlar
├─ stores/settings.ts     # Pinia store
└─ views/                 # Home, ProjectView, NotFound
```

## 🌐 Deploy

`bun run build` → `dist/` papkasini **Vercel**, **Netlify** yoki **Cloudflare Pages** ga yuklang.
SPA bo'lgani uchun barcha yo'llarni `index.html` ga yo'naltiring (Netlify: `_redirects` → `/* /index.html 200`).
