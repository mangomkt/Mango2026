import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Services from '../views/Services.vue'
import Work from '../views/Work.vue'
import Contact from '../views/Contact.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/services', name: 'services', component: Services },
    { path: '/work', name: 'work', component: Work },
    { path: '/contact', name: 'contact', component: Contact }
  ],
  scrollBehavior: () => ({ top: 0 })
})
