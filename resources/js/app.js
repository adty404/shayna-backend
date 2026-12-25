import '../sass/app.scss';
import './bootstrap';
import { createApp } from 'vue';
import ExampleComponent from './components/ExampleComponent.vue';

if (document.querySelector('#app')) {
    createApp({}).component('example-component', ExampleComponent).mount('#app');
}
