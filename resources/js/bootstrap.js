import axios from 'axios';
window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// Configurar base URL
axios.defaults.baseURL = 'http://localhost:8000';

// Adicionar token em todas as requisições
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Tratar respostas não autorizadas
axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

import './bootstrap';
import { createApp, h } from 'vue';
import router from './router.js';

const app = createApp({
    render() {
        return h('div', { id: 'app' }, [
            h('router-view')
        ]);
    }
});

app.use(router);
app.mount('#app');