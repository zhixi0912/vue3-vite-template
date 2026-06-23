import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/views/login.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      alias: '/home',
      component: Home,
      meta: { title: 'Home' },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
    },
  ],
})

router.beforeEach((to, _from, next) => {
  // const token = true
  // if (!token && to.path !== '/login') {
  //   next('/login')
  //   return
  // }
  next()
})

export default router
