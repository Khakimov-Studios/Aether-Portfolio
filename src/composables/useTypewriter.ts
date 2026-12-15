import { ref, onMounted, onBeforeUnmount, watch, type Ref } from 'vue'

/** Bir nechta so'zni navbat bilan yozib-o'chiradigan effekt */
export function useTypewriter(words: Ref<string[]>, speed = 80, pause = 1600) {
  const text = ref('')
  let wordIndex = 0
  let deleting = false
  let timer: ReturnType<typeof setTimeout> | undefined

  const tick = () => {
    const list = words.value
    if (!list.length) return
    const word = list[wordIndex % list.length] ?? ''
    text.value = deleting ? word.slice(0, text.value.length - 1) : word.slice(0, text.value.length + 1)

    let delay = deleting ? speed / 2 : speed
    if (!deleting && text.value === word) {
      delay = pause
      deleting = true
    } else if (deleting && text.value === '') {
      deleting = false
      wordIndex++
      delay = 300
    }
    timer = setTimeout(tick, delay)
  }

  const restart = () => {
    clearTimeout(timer)
    text.value = ''
    wordIndex = 0
    deleting = false
    tick()
  }

  onMounted(tick)
  onBeforeUnmount(() => clearTimeout(timer))
  watch(words, restart)

  return text
}
