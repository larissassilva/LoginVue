<!-- resources/js/components/AdminDashboard.vue -->
<template>
  <div class="admin-dashboard">
    <h1>Painel Administrativo</h1>
    <p>Bem-vindo, {{ user?.name }}!</p>
    <button @click="logout">Sair</button>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'AdminDashboard',
  data() {
    return {
      user: null
    };
  },
  async created() {
    // Verificar se usuário está autenticado
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    } else {
      this.$router.push('/login');
    }
  },
  methods: {
    async logout() {
      try {
        await axios.post('/api/logout');
      } catch (error) {
        console.error('Erro ao fazer logout:', error);
      } finally {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
        this.$router.push('/login');
      }
    }
  }
};
</script>