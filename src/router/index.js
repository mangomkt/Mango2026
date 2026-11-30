import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Services from '../views/Services.vue'
import Tools from '../views/Tools.vue'
import Contact from '../views/Contact.vue'

const titled = (title) => ({ title: `${title} | Mango Marketing` })

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home, meta: { title: 'Mango Marketing | Websites, SEO, ADA and Email' } },
    { path: '/services', name: 'services', component: Services, meta: titled('Services') },
    { path: '/tools', name: 'tools', component: Tools, meta: titled('Free Marketing Tools') },
    {
      path: '/tools/contrast',
      component: () => import('../views/tools/ContrastChecker.vue'),
      meta: titled('Color Contrast Checker')
    },
    {
      path: '/tools/qr',
      component: () => import('../views/tools/QrGenerator.vue'),
      meta: titled('QR Code Generator')
    },
    {
      path: '/tools/utm',
      component: () => import('../views/tools/UtmBuilder.vue'),
      meta: titled('UTM Link Builder')
    },
    {
      path: '/tools/serp',
      component: () => import('../views/tools/SerpPreview.vue'),
      meta: titled('Google Snippet Preview')
    },
    { path: '/contact', name: 'contact', component: Contact, meta: titled('Contact') },
    { path: '/work', redirect: '/services' },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
})

export default router
