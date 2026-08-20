import { createRouter, createWebHistory } from 'vue-router'
import { useProfileStore } from '../stores/profile'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/onboarding', name: 'onboarding', component: () => import('../views/OnboardingView.vue'), meta: { skipGuard: true } },
  { path: '/categories', name: 'categories', component: () => import('../views/CategoriesView.vue') },
  { path: '/category/:slug', name: 'category-detail', component: () => import('../views/DrawingListView.vue'), props: true },
  { path: '/draw/:id', name: 'draw', component: () => import('../views/DrawingView.vue'), props: true },
  { path: '/awards', name: 'awards', component: () => import('../views/AwardsView.vue') },
  { path: '/profile', name: 'profile', component: () => import('../views/ProfileView.vue') },
  { path: '/certificate/:id?', name: 'certificate', component: () => import('../views/CertificateView.vue'), props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  const profile = useProfileStore()
  if (!to.meta.skipGuard && !profile.isSetupComplete) {
    return { name: 'onboarding' }
  }
  return true
})

export default router
