/**
 * Barcha FitText'lar bitta kadrda o'lchanadi: avval hammasi o'qiladi, keyin hammasi yoziladi.
 * Shunda brauzer layout'ni qayta-qayta hisoblamaydi (layout thrashing yo'q).
 */
type Job = { read: () => number | null; write: (size: number) => void }
const queue = new Set<Job>()
let raf = 0

function flush() {
  raf = 0
  const jobs = [...queue]
  queue.clear()
  const sizes = jobs.map((j) => j.read()) // 1) faqat o'qish
  jobs.forEach((j, i) => sizes[i] != null && j.write(sizes[i]!)) // 2) faqat yozish
}

export function scheduleFit(job: Job) {
  queue.add(job)
  if (!raf) raf = requestAnimationFrame(flush)
}
