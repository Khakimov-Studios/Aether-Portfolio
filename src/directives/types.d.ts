import type { vReveal, vPause } from './reveal'

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: typeof vReveal
    vPause: typeof vPause
  }
}
export {}
