import { createApp } from 'vue';
import PanelProductos from './components/PanelProductos.vue';

// Creamos y montamos la app directamente sobre el contenedor #app
const app = createApp(PanelProductos);
app.mount('#app');