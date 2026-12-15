import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'

// `bun run build:artifact` — sandbox (claude.ai) ichida URL o'zgartirib bo'lmaydi, shuning uchun memory history
const history =
  import.meta.env.MODE === 'artifact' ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL)

export const router = createRouter({
  history,
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    {
      path: '/projects/:slug',
      name: 'project',
      component: () => import('@/views/ProjectView.vue'),
      props: true,
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') },
  ],
  scrollBehavior(to, from, saved) {
    // Sahifa almashganda o'tish animatsiyasi (0.35s + 0.35s) tugashini kutamiz
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
    const pageChanged = to.path !== from.path
    if (saved) return saved
    if (to.hash) {
      return (pageChanged ? wait(750) : Promise.resolve()).then(() => ({
        el: to.hash,
        behavior: pageChanged ? 'instant' : 'smooth',
        top: 80,
      }))
    }
    return { top: 0 }
  },
})
