<div align="center">

# 🌍 Aether-Portfolio

**Khakimov G'olibjon** — full-stack dasturchi portfoliosi.<br>
Pikselli 3D globus, aylanadigan kublar va lime-yashil retro dizayn.

<br>

![Vue](https://img.shields.io/badge/Vue_3-0d0f0b?style=for-the-badge&logo=vuedotjs&logoColor=b6f36b)
![TypeScript](https://img.shields.io/badge/TypeScript-0d0f0b?style=for-the-badge&logo=typescript&logoColor=4a8ff0)
![Bun](https://img.shields.io/badge/Bun-0d0f0b?style=for-the-badge&logo=bun&logoColor=efe6c6)
![Vite](https://img.shields.io/badge/Vite-0d0f0b?style=for-the-badge&logo=vite&logoColor=b6f36b)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-0d0f0b?style=for-the-badge&logo=tailwindcss&logoColor=4a8ff0)

<br>

[Imkoniyatlar](#-imkoniyatlar) • [Ishga tushirish](#-ishga-tushirish) • [Texnologiyalar](#-texnologiyalar) • [Tezlik](#-tezlik) • [O'zgartirish](#%EF%B8%8F-ozingizniki-qilish) • [Deploy](#-deploy)

<br>

<img src="docs/preview.png" alt="Aether-Portfolio bosh sahifasi" width="860">

<br><br>

<img src="docs/projects.png" alt="Loyihalar bo'limi" width="860">

<br>

---

## ✨ Imkoniyatlar

🌍 **Pikselli 3D globus**<br>
O'zi aylanadi, sichqoncha yoki barmoq bilan buriladi, bulutlari alohida suzadi.

🧊 **Aylanadigan 3D kublar**<br>
TypeScript, JavaScript va Kotlin uchun. Sichqoncha olib borilsa tezlashadi.

🃏 **3D egiladigan kartalar**<br>
Loyiha va til kartalari sichqonchaga qarab egiladi, qattiq lime soya bilan ko'tariladi.

🎞️ **Jonli loyiha muqovalari**<br>
Bun Island orolchasi ochiladi, Winter Night'da pikselli qor yog'adi, Nasiya'da telefon jonlanadi.

🔤 **Bo'rtib chiqqan sarlavhalar**<br>
Ko'k 3D chuqurlik. O'lchami ekranga avtomatik moslashadi va hech qachon qutidan chiqmaydi.

🌗 **Qorong'i va yorug' tema** · 🌍 **O'zbek va ingliz tillari**

📱 **Har qanday ekranga mos** · ✉️ **Tekshiruvli aloqa formasi**

<br>

## 🚀 Ishga tushirish

Kerak: **Bun 1.4** yoki undan yangisi.

</div>

```bash
git clone https://github.com/Khakimov-Studios/Aether-Portfolio.git
cd Aether-Portfolio
bun install
bun run dev
```

<div align="center">

| Buyruq | Vazifasi |
| :---: | :---: |
| `bun run dev` | Dev server: http://localhost:5173 |
| `bun run build` | Tiplarni tekshirish + production build → `dist/` |
| `bun run preview` | Build natijasini ko'rish |
| `bun run typecheck` | Faqat TypeScript tekshiruvi |
| `bun run gen:globe` | Globus xaritasini qayta yasash |
| `bun run build:artifact` | claude.ai artifact uchun build |

<br>

## 🧰 Texnologiyalar

| Kutubxona | Vazifasi |
| :---: | :---: |
| **Vue 3** | UI framework (`<script setup>`) |
| **TypeScript** | Qat'iy (strict) tiplar |
| **Bun** | Paket menejeri va runtime |
| **Vite** | Dev server va bundler |
| **Tailwind CSS v4** | Stil |
| **Vue Router** | Sahifalar va loyiha sahifalari |
| **Pinia** | Tema va til holati |
| **VueUse** | Dark mode, clipboard, scroll |
| **vue-i18n** | Tarjimalar (build paytida kompilyatsiya) |
| **Zod Mini** | Forma tekshiruvi |
| **Fontsource** | Sayt ichidagi shriftlar |

<br>

## ⚡ Tezlik

Kuchsiz telefonlarda ham silliq ishlashi uchun optimallashtirilgan.<br>
O'lchov: Pixel 5 emulyatsiyasi, protsessor **6 barobar** sekinlashtirilgan.

| | Oldin | Hozir |
| :---: | :---: | :---: |
| Yuklanish | 2,0 s | **0,39 s** |
| Eng uzun bloklovchi vazifa | 930 ms | **264 ms** |
| Globus va scroll | 54 FPS | **60 FPS** |
| Bosh sahifa JS | 102 KB | **57 KB** |

Globus xaritasi build paytida tayyorlanadi · har kadr jadvaldan o'qiladi<br>
Ekrandan tashqaridagi animatsiyalar to'xtaydi · bo'limlar bo'laklab chiziladi<br>
Shriftlar sayt ichida · tarjima kompilyatori brauzerga yuborilmaydi

<br>

## ✏️ O'zingizniki qilish

| Fayl | Nima bor |
| :---: | :---: |
| `src/data/portfolio.ts` | Ism, aloqa, tillar, frameworklar, loyihalar |
| `src/i18n/uz.json` · `en.json` | Sayt matnlari |
| `src/assets/main.css` | Ranglar va shriftlar (`@theme`) |
| `src/components/ContactSection.vue` | Formani backend'ga ulash (`submit()`) |

<br>

## 🌐 Deploy

**Vercel**, **Netlify** yoki **Cloudflare Pages**<br>
Build buyrug'i: `bun run build` · Chiqish papkasi: `dist`

SPA bo'lgani uchun barcha yo'llar `index.html` ga yo'naltiriladi.<br>
Netlify uchun `public/_redirects` tayyor.

<br>

## 📁 Tuzilma

| Papka | Ichida |
| :---: | :---: |
| `src/components/` | Bo'limlar, globus, kublar, muqovalar |
| `src/composables/` | Typewriter, tilt, sanagich, FitText rejalashtiruvchisi |
| `src/directives/` | `v-reveal` va `v-pause` |
| `src/data/` | Barcha kontent (tiplangan) |
| `src/i18n/` | Tarjimalar |
| `src/views/` | Bosh sahifa, loyiha sahifasi, 404 |
| `scripts/` | Globus xaritasi generatori |

<br>

---

Yaratuvchi **Khakimov G'olibjon** · [Khakimov-Studios](https://github.com/Khakimov-Studios)

Agar sizga yoqqan bo'lsa, ⭐ qo'yishni unutmang!

</div>
