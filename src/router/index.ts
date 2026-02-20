import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'MainView',
    component: () => import('../views/MainView.vue'),
    meta: { footer: { showSearch: false, showLanguageButton: false, showBackButton: false, showQR: false } },
  },
  {
    path: '/language',
    name: 'LanguageView',
    component: () => import('../views/LanguageView.vue'),
    meta: { footer: { showBackButton: false, showQR: false, showLanguageButton: false } },
  },
  {
    path: '/home',
    name: 'HomeView',
    component: () => import('../views/HomeView.vue'),
    meta: { footer: { showBackButton: true, showQR: false, showLanguageButton: true } },
  },
  {
    path: '/auth',
    name: 'AuthView',
    component: () => import('../views/AuthPage.vue'),
    meta: { footer: { showBackButton: true, showLanguageButton: true } },
  },
  {
    path: '/faq',
    name: 'FaqView',
    component: () => import('../views/FaqView.vue'),
    meta: { footer: { showBackButton: true, showHomeButton: true, showLanguageButton: true } },
  },
  {
    path: '/departments',
    name: 'DepartmentsView',
    component: () => import('../views/DepartmentsView.vue'),
    meta: { footer: { showBackButton: true, showHomeButton: true, showLanguageButton: true } },
  },
  {
    path: '/departments/:id',
    name: 'DoctorsView',
    component: () => import('../views/DoctorsView.vue'),
    meta: { footer: { showBackButton: true, showHomeButton: true, showLanguageButton: true } },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
