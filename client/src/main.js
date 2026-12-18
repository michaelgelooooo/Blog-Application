import 'bootswatch/dist/litera/bootstrap.min.css';
import 'bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "notyf/notyf.min.css";
import "./style.css";

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';


const app = createApp(App);


app.use(createPinia());
app.use(router);


app.mount('#app');