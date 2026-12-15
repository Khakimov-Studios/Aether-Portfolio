import type { Locale } from '@/i18n'
import type { PixelIconName } from '@/components/pixel-icons'

/** Matn har bir til uchun alohida */
export type LocalizedText = Record<Locale, string>

export interface Profile {
  name: string
  firstName: string
  lastName: string
  initials: string
  location: LocalizedText
  email: string
  github: string
  socials: { label: string; url: string; icon: 'github' | 'linkedin' | 'telegram' | 'mail' }[]
  stats: { key: 'languages' | 'projects' | 'platforms' | 'frameworks'; value: number; suffix?: string }[]
}

export interface Language {
  code: string
  name: string
  note: LocalizedText
}

export type StackArea = 'frontend' | 'mobile' | 'backend' | 'desktop' | 'tools'
export interface StackGroup {
  area: StackArea
  icon: PixelIconName
  items: string[]
}

export type ProjectCategory = 'desktop' | 'mobile'
export type ProjectCover = 'island' | 'snow' | 'nasiya'

export interface Project {
  slug: string
  title: string
  year: number
  category: ProjectCategory
  cover: ProjectCover
  icon: PixelIconName
  tagline: LocalizedText
  summary: LocalizedText
  description: LocalizedText
  features: LocalizedText[]
  stack: string[]
  platforms: string[]
  openSource?: boolean
  codeUrl?: string
  downloadUrl?: string
}

// ✏️ Ma'lumotlarni shu yerda o'zgartirasiz
const GITHUB = 'https://github.com/Khakimov-Studios'

export const profile: Profile = {
  name: "Khakimov G'olibjon",
  firstName: "G'olibjon",
  lastName: 'Khakimov',
  initials: 'KG',
  location: { uz: "O'zbekiston", en: 'Uzbekistan' },
  email: 'hello@example.com', // TODO: haqiqiy email
  github: GITHUB,
  socials: [
    { label: 'GitHub', url: GITHUB, icon: 'github' },
    { label: 'Email', url: 'mailto:hello@example.com', icon: 'mail' },
  ],
  stats: [
    { key: 'languages', value: 3 },
    { key: 'projects', value: 3 },
    { key: 'platforms', value: 4 },
    { key: 'frameworks', value: 35, suffix: '+' },
  ],
}

export const languages: Language[] = [
  {
    code: 'TS',
    name: 'TypeScript',
    note: { uz: 'Asosiy tilim: frontend, backend, desktop', en: 'My main language: frontend, backend, desktop' },
  },
  {
    code: 'JS',
    name: 'JavaScript',
    note: { uz: 'Brauzerdan serverga, Bun va Node.js', en: 'Browser to server, Bun and Node.js' },
  },
  {
    code: 'KT',
    name: 'Kotlin',
    note: { uz: 'Android, Jetpack Compose va backend', en: 'Android, Jetpack Compose and backend' },
  },
]

export const stackGroups: StackGroup[] = [
  { area: 'frontend', icon: 'code', items: ['Angular', 'React', 'Vue', 'Svelte', 'Solid', 'Next.js', 'Nuxt', 'Astro', 'Tailwind CSS'] },
  { area: 'mobile', icon: 'phone', items: ['Expo', 'React Native', 'Jetpack Compose', 'Compose Multiplatform', 'Ionic', 'Capacitor'] },
  { area: 'backend', icon: 'server', items: ['NestJS', 'Express', 'Fastify', 'Hono', 'Elysia', 'Ktor', 'Spring Boot', 'PostgreSQL'] },
  { area: 'desktop', icon: 'notch', items: ['Electron', 'Tauri', 'GNOME Shell', 'Clutter', 'Cairo', 'D-Bus'] },
  { area: 'tools', icon: 'bolt', items: ['Bun', 'Node.js', 'Deno', 'Vite', 'Gradle', 'Git', 'Docker', 'GitHub Actions'] },
]

export const projects: Project[] = [
  {
    slug: 'bun-island',
    title: 'Bun Island',
    year: 2026,
    category: 'desktop',
    cover: 'island',
    icon: 'notch',
    openSource: true,
    tagline: {
      uz: "GNOME ish stolining tepasidagi, kerak bo'lganda kattalashadigan \"orolcha\".",
      en: 'A notch at the top of your GNOME desktop that grows when you need it.',
    },
    summary: {
      uz: 'Fokus taymer, musiqa, ob-havo, bufer va AI agentingiz hozir nima qilayotgani: hammasi bitta orolchada.',
      en: 'Focus timer, music, weather, clipboard, and what your AI coding agent is doing right now.',
    },
    description: {
      uz: "Bun Island — GNOME Shell kengaytmasi. Electron emas: TypeScript Bun bilan yig'ilgan va GNOME'ning o'z St, Clutter va Cairo vositalarida chizilgan. Paket hajmi taxminan 2 MB.",
      en: "Bun Island is a GNOME Shell extension, not an Electron app: TypeScript bundled by Bun, drawn with GNOME's own St, Clutter and Cairo. The package is about 2 MB.",
    },
    features: [
      { uz: "Fokus: tanaffusli taymer va kunlik maqsad. Deep work rejimi bildirishnomalarni o'chiradi va tanlangan ilovalarni bloklaydi", en: 'Focus: a timer with breaks and a daily goal. Deep work silences notifications and blocks the apps you choose' },
      { uz: 'Musiqa: Spotify, brauzerlar, VLC va istalgan MPRIS pleyer, albom rangida yorug\'lik bilan', en: 'Music: Spotify, browsers, VLC and any MPRIS player, with a glow in the colour of the album' },
      { uz: "AI agentlar: Claude Code yoki OpenCode nima qilayotganini qadam-baqadam ko'rsatadi, Continue tugmasi bilan", en: 'AI agents: see what Claude Code or OpenCode is doing, step by step, with a Continue button' },
      { uz: 'Bugun: vazifalar GNOME taqvimi voqealari yonida', en: "Today: today's tasks beside your GNOME calendar events" },
      { uz: "Bufer: oxirgi 7 ta nusxa, rang kodlari rangda ko'rinadi", en: 'Clipboard: the last seven texts you copied, colour codes shown in colour' },
      { uz: 'Ob-havo va havo sifati: keyingi soatlar va 4 kun', en: 'Weather and air quality: the next hours and four days' },
    ],
    stack: ['TypeScript', 'Bun', 'GNOME Shell', 'Clutter', 'Cairo', 'D-Bus'],
    platforms: ['Fedora 45', 'GNOME 51'],
    codeUrl: `${GITHUB}/Bun-Island`,
    downloadUrl: `${GITHUB}/Bun-Island/releases`,
  },
  {
    slug: 'winter-night',
    title: 'Winter Night',
    year: 2026,
    category: 'desktop',
    cover: 'snow',
    icon: 'snow',
    openSource: true,
    tagline: {
      uz: "Ish stolingizga qor yog'adi, oynalar ustiga qo'nadi va siz qor odam yasashingiz mumkin.",
      en: 'Snow falls on your desktop, settles on your windows, and you can build a snowman.',
    },
    summary: {
      uz: "Qor, gullar, kapalaklar va xazonrezgi: to'rt fasl ish stolingizda. Fedora va Windows uchun.",
      en: 'Snow, blossoms, butterflies and falling leaves: four seasons on your desktop. For Fedora and Windows.',
    },
    description: {
      uz: "Winter Night har bir ekranga shaffof, kliklarni o'tkazib yuboradigan oyna ochadi va canvas'da qor chizadi. Fedora'da qor boshqa oynalar ustiga qo'nishi uchun kichik GNOME Shell kengaytmasi ham bor. MIT litsenziyasi.",
      en: 'Winter Night opens a transparent, click-through window on each display and draws snow on a canvas. On Fedora a small GNOME Shell extension lets snow settle on other windows. MIT licence.',
    },
    features: [
      { uz: "Haqiqiydek qor: olti qirrali kristallar, parallaks chuqurlik va shovqinli shamol", en: 'Real-looking snow: six-fold crystals, parallax depth and a noise-driven wind' },
      { uz: "Qor oynalar ustiga qo'nadi; oynani silkitsangiz, bo'lak-bo'lak bo'lib uchib ketadi", en: 'Snow settles on windows; shake one and it flies off in clumps' },
      { uz: 'Qor odam yasang: sharlarni dumalating, uchtasini qo\'ying, ko\'zlari kursorga qaraydi', en: 'Build a snowman: roll balls, stack three, its eyes follow your cursor' },
      { uz: "To'rt fasl: bahorda gullar, yozda momaqaymoq urug'lari, kuzda barglar, kapalaklar", en: 'Four seasons: blossoms, dandelion seeds, falling leaves and butterflies' },
      { uz: "60 fps, sekin kompyuterlarda kamroq qor, to'liq ekranli video vaqtida pauza", en: '60 fps, fewer flakes on slower computers, a pause behind fullscreen video' },
    ],
    stack: ['Electron', 'Bun', 'TypeScript', 'Canvas', 'GNOME Shell'],
    platforms: ['Fedora', 'Windows 10/11'],
    codeUrl: `${GITHUB}/Snow-Falling`,
    downloadUrl: `${GITHUB}/Snow-Falling/releases`,
  },
  {
    slug: 'nasiya',
    title: 'Nasiya',
    year: 2026,
    category: 'mobile',
    cover: 'nasiya',
    icon: 'phone',
    tagline: {
      uz: "Nasiya savdolar uchun ilova. Hozir foydalanuvchilarga tarqatilmoqda.",
      en: 'An app for selling on credit. Now being rolled out to users.',
    },
    summary: {
      uz: "To'liq Kotlin'da yozilgan nasiya ilovasi. Hozir odamlarga tarqatilmoqda.",
      en: 'A credit-sales app written fully in Kotlin, now being rolled out to people.',
    },
    description: {
      uz: "Nasiya — to'liq Kotlin'da yozilgan ilova. Hozir u real foydalanuvchilarga tarqatilmoqda.",
      en: 'Nasiya is an app written fully in Kotlin. It is now being rolled out to real users.',
    },
    features: [
      { uz: "To'liq Kotlin'da yozilgan", en: 'Written fully in Kotlin' },
      { uz: 'Real foydalanuvchilarga tarqatilmoqda', en: 'Being rolled out to real users' },
    ],
    stack: ['Kotlin', 'Android'],
    platforms: ['Android'],
  },
]
