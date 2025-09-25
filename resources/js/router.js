// resources/js/router.js
import { createRouter, createWebHistory } from 'vue-router';
import Login from './components/Login.vue';
import AdminDashboard from './components/AdminDashboard.vue';

const routes = [
  { path: '/login', component: Login },
  { path: '/admin/dashboard', component: AdminDashboard },
  { path: '/', redirect: '/login' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Guard de navegação
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  if (to.path === '/admin/dashboard') {
    if (!token || user.role !== 'admin') {
      next('/login');
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;