import { createWebHistory, createRouter } from 'vue-router'
import RegisterView from '../views/RegisterView.vue';
import LoginView from '../views/LoginView.vue';
import DetailView from '../views/DetailView.vue';
import CartView from '../views/CartView.vue';
import LandingPage from '../views/LandingPage.vue';
import GenreSearch from '../views/GenreSearch.vue';
import HomeView from '../views/HomeView.vue';

const routes = [
    { path: '/', component: LandingPage },
    { path: '/register', component: RegisterView },
    { path: '/login', component: LoginView },
    { path: '/home', component: HomeView },
    { path: '/genresearch', component: GenreSearch },
    { path: '/movies/:id', component: DetailView },
    { path: '/cart', component: CartView },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;