import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/',
    redirect: '/books',
  },
  {
    path: '/books',
    name: 'BookList',
    component: () => import('@/views/books/BookList.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/books/add',
    name: 'BookAdd',
    component: () => import('@/views/books/BookForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/books/:id',
    name: 'BookDetail',
    component: () => import('@/views/books/BookDetail.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/books/:id/edit',
    name: 'BookEdit',
    component: () => import('@/views/books/BookForm.vue'),
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const requiresAuth = to.meta.requiresAuth

  if (requiresAuth && !token) {
    next({ name: 'Login' })
  } else if ((to.name === 'Login' || to.name === 'Register') && token) {
    next({ name: 'BookList' })
  } else {
    next()
  }
})

export default router

