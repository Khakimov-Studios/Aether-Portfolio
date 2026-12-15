<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useClipboard } from '@vueuse/core'
import * as z from 'zod/mini'
import { profile } from '@/data/portfolio'
import SectionHeading from './SectionHeading.vue'
import SocialIcon from './SocialIcon.vue'
import PixelIcon from './PixelIcon.vue'

const { t } = useI18n()
const { copy, copied } = useClipboard()

const schema = computed(() =>
  z.object({
    name: z.string().check(z.trim(), z.minLength(2, t('contact.errors.name'))),
    email: z.email(t('contact.errors.email')),
    message: z.string().check(z.trim(), z.minLength(10, t('contact.errors.message'))),
  }),
)
type Form = z.infer<typeof schema.value>

const form = reactive<Form>({ name: '', email: '', message: '' })
const errors = ref<Partial<Record<keyof Form, string>>>({})
const status = ref<'idle' | 'sending' | 'sent'>('idle')
const fields = [
  { key: 'name', type: 'text', auto: 'name' },
  { key: 'email', type: 'email', auto: 'email' },
] as const

async function submit() {
  const result = schema.value.safeParse(form)
  if (!result.success) {
    errors.value = Object.fromEntries(result.error.issues.map((i) => [i.path[0], i.message]))
    return
  }
  errors.value = {}
  status.value = 'sending'
  // TODO: haqiqiy backend / Formspree / Telegram bot API ga ulang
  await new Promise((r) => setTimeout(r, 1200))
  status.value = 'sent'
  Object.assign(form, { name: '', email: '', message: '' })
  setTimeout(() => (status.value = 'idle'), 4000)
}

const input =
  'w-full border-2 bg-bg px-4 py-3 text-base outline-none transition focus:border-lime'
</script>

<template>
  <section class="section overflow-hidden">
    <div class="container-x">
      <SectionHeading index="05" :title="t('contact.big')" :subtitle="t('contact.subtitle')" />

      <div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div class="flex flex-col">
          <button class="group flex items-center justify-between gap-4 border-t border-line py-5 text-left" @click="copy(profile.email)">
            <span class="flex items-center gap-4">
              <span class="grid size-10 place-items-center bg-lime text-coal"><PixelIcon name="mail" :size="18" /></span>
              <span>
                <span class="label block text-mute">Email</span>
                <span class="font-semibold break-all group-hover:text-lime">{{ profile.email }}</span>
              </span>
            </span>
            <span class="label shrink-0" :class="copied ? 'text-lime' : 'text-mute'">{{ copied ? '[ ✓ ]' : '[ copy ]' }}</span>
          </button>
          <a
            v-for="s in profile.socials.filter((s) => s.icon !== 'mail')"
            :key="s.label"
            :href="s.url"
            target="_blank"
            rel="noopener"
            class="group flex items-center justify-between border-t border-line py-5 last:border-b"
          >
            <span class="flex items-center gap-4">
              <span class="grid size-10 place-items-center border border-line group-hover:border-lime group-hover:text-lime"><SocialIcon :icon="s.icon" :size="18" /></span>
              <span class="font-pixel text-xl uppercase group-hover:text-lime">{{ s.label }}</span>
            </span>
            <PixelIcon name="arrow" :size="16" class="transition group-hover:translate-x-1 group-hover:text-lime" />
          </a>
        </div>

        <form class="card relative flex flex-col gap-5 p-6 shadow-[8px_8px_0_0_var(--color-sky)] sm:p-8" novalidate @submit.prevent="submit">
          <div class="grid gap-5 sm:grid-cols-2">
            <label v-for="f in fields" :key="f.key" class="flex flex-col gap-2">
              <span class="label">{{ t(`contact.${f.key}`) }}</span>
              <input v-model="form[f.key]" :type="f.type" :autocomplete="f.auto" :class="[input, errors[f.key] ? 'border-red-500' : 'border-line']" />
              <span v-if="errors[f.key]" class="label text-red-500">! {{ errors[f.key] }}</span>
            </label>
          </div>
          <label class="flex flex-col gap-2">
            <span class="label">{{ t('contact.message') }}</span>
            <textarea v-model="form.message" rows="6" :class="[input, 'resize-none', errors.message ? 'border-red-500' : 'border-line']" />
            <span v-if="errors.message" class="label text-red-500">! {{ errors.message }}</span>
          </label>
          <button type="submit" class="btn-lime self-start" :disabled="status === 'sending'">
            {{ status === 'sending' ? t('contact.sending') : t('contact.send') }}
            <PixelIcon name="arrow" :size="14" :class="status === 'sending' && 'animate-pulse'" />
          </button>

          <div v-if="status === 'sent'" class="absolute inset-0 grid place-items-center bg-lime p-6 text-center text-coal">
            <div>
              <PixelIcon name="check" :size="72" class="mx-auto" />
              <p class="mt-5 font-pixel text-xl uppercase">{{ t('contact.success') }}</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
