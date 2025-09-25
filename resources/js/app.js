import './bootstrap';
import { createApp } from 'vue';
import router from './router.js';

// Se estiver usando componentes inline com template string
const app = createApp({
    template: '<div id="app"><router-view></router-view></div>'
});

// Ou melhor ainda, usar componente Single File
// import App from './App.vue';
// const app = createApp(App);

app.use(router);
app.mount('#app');