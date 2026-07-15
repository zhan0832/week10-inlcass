import {createRouter, createWebHistory} from 'vue-router';
import Home from '../views/Home.vue';
import SingleStudent from '../views/SingleStudent.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/student/:id',
    name: 'SingleStudent',
    component: SingleStudent
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;