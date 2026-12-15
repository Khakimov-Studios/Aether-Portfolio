<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { MAP_W, MAP_H, MAP_B64 } from './globe-map'

/**
 * Pikselli 3D globus — kuchsiz telefonlar uchun optimallashtirilgan:
 *  • xarita build paytida tayyorlangan (globe-map.ts), bu yerda hech qanday shovqin hisoblanmaydi;
 *  • har bir pikselning kenglik/uzunligi va yorug'ligi bir marta hisoblanadi,
 *    har kadrda faqat jadvaldan o'qiladi (trigonometriya yo'q);
 *  • tinch holatda 30 kadr/s, ekrandan tashqarida yoki tab yashirin bo'lsa — to'liq pauza.
 */
const canvas = ref<HTMLCanvasElement | null>(null)
const N = 128

// ── xaritani ochish (16 KB, bir zumda) ───────────────────────────────
const map = new Uint8Array(MAP_W * MAP_H)
{
  const bin = atob(MAP_B64)
  for (let i = 0; i < bin.length; i++) {
    const b = bin.charCodeAt(i)
    map[i * 2] = b & 15
    map[i * 2 + 1] = b >> 4
  }
}

// ── ranglar jadvali: tur × [soya, o'rta, yorug'] × [kecha, kunduz] ───
type RGB = [number, number, number]
const PALETTE: RGB[][] = [
  [[18, 52, 102], [30, 86, 156], [48, 122, 196]], // 0 chuqur okean
  [[30, 104, 138], [52, 152, 182], [98, 200, 212]], // 1 sayoz suv
  [[34, 84, 42], [56, 132, 58], [96, 178, 76]], // 2 quruqlik
  [[78, 122, 48], [128, 176, 70], [178, 214, 108]], // 3 tepalik
  [[176, 166, 136], [222, 212, 180], [246, 240, 220]], // 4 muz
  [[196, 202, 206], [232, 236, 238], [255, 255, 255]], // 5 bulut
  [[186, 176, 140], [226, 216, 180], [242, 234, 204]], // 6 chekka
]
const LUT = new Uint32Array(7 * 6)
PALETTE.forEach((shades, kind) =>
  shades.forEach(([r, g, b], shade) =>
    [0.5, 1].forEach((k, day) => {
      LUT[kind * 6 + shade * 2 + day] = (255 << 24) | (Math.round(b * k) << 16) | (Math.round(g * k) << 8) | Math.round(r * k)
    }),
  ),
)

// ── piksel jadvallari (bir marta) ────────────────────────────────────
const TILT = 0.38
const BAYER = [-0.09, 0.03, 0.09, -0.03]
const L = [-0.55, 0.5, 0.68]
const lm = Math.hypot(L[0]!, L[1]!, L[2]!)

let count = 0
const pos = new Uint16Array(N * N) // buferdagi o'rni
const row = new Uint16Array(N * N) // xarita qatori (kenglik)
const lon0 = new Float32Array(N * N) // boshlang'ich uzunlik, xarita kataklarida
const light = new Uint8Array(N * N) // soya*2 + kunduz
const rim = new Uint8Array(N * N)

function precompute() {
  const ct = Math.cos(TILT), st = Math.sin(TILT)
  for (let py = 0; py < N; py++) {
    for (let px = 0; px < N; px++) {
      const nx = ((px + 0.5) / N) * 2 - 1
      const ny = -(((py + 0.5) / N) * 2 - 1)
      const r2 = nx * nx + ny * ny
      if (r2 > 1) continue
      const nz = Math.sqrt(1 - r2)
      const d = (nx * L[0]! + ny * L[1]! + nz * L[2]!) / lm + BAYER[(px & 1) + (py & 1) * 2]!
      const shade = d > 0.5 ? 2 : d > 0.08 ? 1 : 0
      const y1 = ny * ct - nz * st
      const z1 = ny * st + nz * ct
      const lat = Math.asin(Math.max(-1, Math.min(1, y1)))
      const lon = Math.atan2(z1, nx)
      pos[count] = py * N + px
      row[count] = Math.min(MAP_H - 1, Math.floor(((lat + Math.PI / 2) / Math.PI) * MAP_H))
      lon0[count] = ((lon / (Math.PI * 2)) % 1) * MAP_W + MAP_W
      light[count] = shade * 2 + (d < -0.25 ? 0 : 1)
      rim[count] = r2 > 0.955 ? 1 : 0
      count++
    }
  }
}

// ── chizish ──────────────────────────────────────────────────────────
let ctx: CanvasRenderingContext2D | null = null
let img: ImageData | null = null
let buf: Uint32Array | null = null

function draw(angle: number, cloudShift: number) {
  if (!ctx || !img || !buf) return
  const off = (angle / (Math.PI * 2)) * MAP_W
  const coff = cloudShift * MAP_W
  for (let i = 0; i < count; i++) {
    const li = light[i]!
    if (rim[i]) {
      buf[pos[i]!] = LUT[36 + li]!
      continue
    }
    const base = row[i]! * MAP_W
    const tx = ((lon0[i]! - off) % MAP_W + MAP_W) % MAP_W | 0
    const cx = ((lon0[i]! - off + coff) % MAP_W + MAP_W) % MAP_W | 0
    const kind = map[base + cx]! & 8 ? 5 : map[base + tx]! & 7
    buf[pos[i]!] = LUT[kind * 6 + li]!
  }
  ctx.putImageData(img, 0, 0)
}

// ── animatsiya ───────────────────────────────────────────────────────
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
let angle = 1.2
let velocity = 0.0045
let cloudShift = 0
let raf = 0
let last = 0
let acc = 0
let dragging = false
let lastX = 0
let onScreen = true
let io: IntersectionObserver | null = null

function frame(t: number) {
  raf = 0
  const dt = Math.min(64, t - (last || t))
  last = t
  acc += dt
  // tinch holatda ~30 kadr/s yetarli, sudrayotganda — har kadr
  if (dragging || acc >= 32) {
    const k = acc / 16.67
    acc = 0
    if (!dragging) {
      velocity += (0.0045 - velocity) * 0.03 * k
      angle += velocity * k
    }
    cloudShift += 0.0004 * k
    draw(angle, cloudShift)
  }
  schedule()
}
function schedule() {
  if (!raf && onScreen && !document.hidden && !reduced) {
    last = 0
    raf = requestAnimationFrame(frame)
  }
}
function stop() {
  cancelAnimationFrame(raf)
  raf = 0
}
const onVisibility = () => (document.hidden ? stop() : schedule())

function onDown(e: PointerEvent) {
  dragging = true
  lastX = e.clientX
  canvas.value?.setPointerCapture(e.pointerId)
}
function onMove(e: PointerEvent) {
  if (!dragging) return
  const dx = e.clientX - lastX
  lastX = e.clientX
  velocity = -(dx / (canvas.value?.clientWidth || 400)) * 3
  angle += velocity
  if (reduced) draw(angle, cloudShift)
}
const onUp = () => (dragging = false)

onMounted(() => {
  precompute()
  ctx = canvas.value?.getContext('2d') ?? null
  if (!ctx) return
  img = ctx.createImageData(N, N)
  buf = new Uint32Array(img.data.buffer)
  draw(angle, 0)
  io = new IntersectionObserver(([e]) => {
    onScreen = !!e?.isIntersecting
    if (onScreen) schedule()
    else stop()
  })
  if (canvas.value) io.observe(canvas.value)
  document.addEventListener('visibilitychange', onVisibility)
  schedule()
})
onBeforeUnmount(() => {
  stop()
  io?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas
    ref="canvas"
    :width="N"
    :height="N"
    class="size-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
    style="image-rendering: pixelated"
    role="img"
    aria-label="Pixel globe"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
  />
</template>
