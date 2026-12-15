<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Winter Night: pikselli qor yog'adi va pastda to'planadi, qor odam turibdi.
// Tezlik uchun: fon bir marta chiziladi (keshlanadi), qor ~30 kadr/s, ekrandan tashqarida to'xtaydi.
const W = 160
const H = 90
const canvas = ref<HTMLCanvasElement | null>(null)
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

type Flake = { x: number; y: number; v: number; d: number }
let flakes: Flake[] = []
let ground = new Float32Array(W)
let raf = 0
let last = 0
let t = 0
let ctx: CanvasRenderingContext2D | null = null
let bg: HTMLCanvasElement | null = null
let io: IntersectionObserver | null = null
let onScreen = false

const SNOWMAN = [
  '...###...',
  '..#####..',
  '..##o##..',
  '...###...',
  '.#######.',
  '###o#####',
  '.#######.',
  '#########',
  '####o####',
  '#########',
  '.#######.',
]

function reset() {
  flakes = Array.from({ length: 110 }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 0.15 + Math.random() * 0.35, d: Math.random() * 6 }))
  ground = new Float32Array(W).map((_, x) => 4 + Math.sin(x / 9) * 1.5)
}

function paintBackground() {
  bg = document.createElement('canvas')
  bg.width = W
  bg.height = H
  const c = bg.getContext('2d')!
  ;['#0b1a36', '#0f2347', '#132c58', '#183769'].forEach((col, i, all) => {
    c.fillStyle = col
    c.fillRect(0, (i * H) / all.length, W, H / all.length + 1)
  })
  c.fillStyle = '#efe6c6'
  c.fillRect(126, 12, 10, 10)
  c.fillRect(125, 14, 12, 6)
  c.fillStyle = '#183769'
  c.fillRect(130, 12, 8, 8)
  c.fillStyle = '#1d4fa8'
  for (let x = 0; x < W; x++) {
    const h = 22 + Math.sin(x / 13) * 7 + Math.sin(x / 5) * 2
    c.fillRect(x, H - h, 1, h)
  }
  const sx = 28
  const sy = H - 6 - SNOWMAN.length
  SNOWMAN.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === '.') return
      c.fillStyle = ch === 'o' ? '#0d0f0b' : '#ffffff'
      c.fillRect(sx + x, sy + y, 1, 1)
    }),
  )
  c.fillStyle = '#f08a24'
  c.fillRect(sx + 6, sy + 2, 2, 1)
}

function draw() {
  if (!ctx || !bg) return
  ctx.drawImage(bg, 0, 0)
  ctx.fillStyle = '#e9eef5'
  ctx.beginPath()
  for (let x = 0; x < W; x++) ctx.rect(x, H - ground[x]!, 1, ground[x]!)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  for (const f of flakes) {
    const s = f.v > 0.38 ? 2 : 1
    ctx.rect(Math.round(f.x), Math.round(f.y), s, s)
  }
  ctx.fill()
}

function step(k = 1) {
  t += k
  for (const f of flakes) {
    f.y += f.v * k
    f.x += (Math.sin((t + f.d * 40) / 40) * 0.2 + 0.08) * k
    const gx = ((Math.floor(f.x) % W) + W) % W
    if (f.y >= H - ground[gx]!) {
      if (ground[gx]! < 16) ground[gx] = ground[gx]! + 0.25
      f.y = -2
      f.x = Math.random() * W
    }
    if (f.x > W) f.x -= W
  }
  for (let x = 1; x < W - 1; x++) ground[x] = ground[x]! + ((ground[x - 1]! + ground[x + 1]!) / 2 - ground[x]!) * 0.05
  if (ground.every((g) => g > 13)) reset()
}

function loop(now: number) {
  raf = 0
  if (now - last >= 32) {
    step(Math.min(3, (now - (last || now)) / 16.67 || 1))
    last = now
    draw()
  }
  schedule()
}
function schedule() {
  if (!raf && onScreen && !document.hidden && !reduced) raf = requestAnimationFrame(loop)
}
const onVisibility = () => schedule()

onMounted(() => {
  ctx = canvas.value?.getContext('2d') ?? null
  reset()
  for (let i = 0; i < 200; i++) step()
  paintBackground()
  draw()
  io = new IntersectionObserver(([e]) => {
    onScreen = !!e?.isIntersecting
    if (onScreen) {
      last = 0
      schedule()
    } else {
      cancelAnimationFrame(raf)
      raf = 0
    }
  })
  if (canvas.value) io.observe(canvas.value)
  document.addEventListener('visibilitychange', onVisibility)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas ref="canvas" :width="W" :height="H" class="size-full object-cover" style="image-rendering: pixelated" aria-hidden="true" />
</template>
