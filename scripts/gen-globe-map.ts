/**
 * Globus xaritasini (qit'alar + bulutlar) bir marta yasab, src/components/globe-map.ts ga yozadi.
 * Shunda telefonda hech narsa hisoblanmaydi.  Ishga tushirish: bun run gen:globe
 */
const TW = 256
const TH = 128

const hash = (x: number, y: number, z: number) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}
const smooth = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
function noise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z)
  const u = smooth(x - xi), v = smooth(y - yi), w = smooth(z - zi)
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz)
  return lerp(
    lerp(lerp(c(0, 0, 0), c(1, 0, 0), u), lerp(c(0, 1, 0), c(1, 1, 0), u), v),
    lerp(lerp(c(0, 0, 1), c(1, 0, 1), u), lerp(c(0, 1, 1), c(1, 1, 1), u), v),
    w,
  )
}
function fbm(x: number, y: number, z: number) {
  let sum = 0, amp = 0.5, f = 1
  for (let i = 0; i < 5; i++) {
    sum += amp * noise(x * f, y * f, z * f)
    f *= 2
    amp *= 0.5
  }
  return sum / 0.97
}

// har bir katak: past 3 bit — yer turi (0..4), 4-bit — bulut
const cells = new Uint8Array(TW * TH)
for (let ty = 0; ty < TH; ty++) {
  const lat = ((ty + 0.5) / TH) * Math.PI - Math.PI / 2
  for (let tx = 0; tx < TW; tx++) {
    const lon = ((tx + 0.5) / TW) * Math.PI * 2
    const x = Math.cos(lat) * Math.cos(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.sin(lon)
    const n = fbm(x * 1.7 + 11, y * 1.7 + 3, z * 1.7 + 7)
    const polar = Math.abs(lat) + (noise(x * 4, y * 4, z * 4) - 0.5) * 0.25
    let kind = polar > 1.25 ? 4 : n > 0.66 ? 3 : n > 0.55 ? 2 : n > 0.51 ? 1 : 0
    if (kind === 3 && n > 0.74) kind = 4
    const cloud = fbm(x * 2.6 + 40, y * 2.6, z * 2.6) > 0.63 ? 8 : 0
    cells[ty * TW + tx] = kind | cloud
  }
}

// ikkita katakni bitta baytga joylab, base64
const packed = new Uint8Array(cells.length / 2)
for (let i = 0; i < packed.length; i++) packed[i] = cells[i * 2]! | (cells[i * 2 + 1]! << 4)
const b64 = Buffer.from(packed).toString('base64')

await Bun.write(
  new URL('../src/components/globe-map.ts', import.meta.url),
  `// Avtomatik yasalgan: scripts/gen-globe-map.ts. Qo'lda o'zgartirmang.\nexport const MAP_W = ${TW}\nexport const MAP_H = ${TH}\nexport const MAP_B64 =\n  '${b64}'\n`,
)
console.log(`globe-map.ts: ${TW}×${TH}, ${b64.length} belgi`)
