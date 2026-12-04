import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import { coverScreen, revealScreen } from '../utils/motion'
import Home from '../views/Home.vue'
import Services from '../views/Services.vue'
import Tools from '../views/Tools.vue'
import Contact from '../views/Contact.vue'
import { tools } from '../data/tools'

const titled = (title) => ({ title: `${title} | Mango Marketing` })

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home, meta: { title: 'Mango Marketing | Websites, SEO, ADA and Email' } },
    { path: '/services', name: 'services', component: Services, meta: titled('Services') },
    { path: '/tools', name: 'tools', component: Tools, meta: titled('Free Marketing Tools') },
    ...tools.map((t) => ({ path: t.to, component: t.load, meta: titled(t.title) })),
    { path: '/contact', name: 'contact', component: Contact, meta: titled('Contact') },
    { path: '/work', redirect: '/services' },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: (to, from, saved) => saved || (to.hash ? { el: to.hash, top: 90 } : { top: 0 })
})

// Brand-color curtain between pages (skipped on first load, same-page changes and reduced motion)
router.beforeEach(async (to, from) => {
  if (from === START_LOCATION || to.path === from.path) return true
  await coverScreen()
  return true
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
  // wait two frames so the new page is painted under the curtain before it lifts
  requestAnimationFrame(() => requestAnimationFrame(revealScreen))
})

router.onError(revealScreen)

export default router
