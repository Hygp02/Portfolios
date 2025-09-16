import { createRouter, createWebHistory } from 'vue-router';
import { auth } from '../utils/firebase.js';

import Projetos from '../views/projeto/Projetos.vue';
import Login from "../views/projeto/Login.vue";
import Admin from "../views/projeto/Admin.vue";
import Cadastro from "@/views/projeto/Cadastro.vue";
import {useUserStore} from "@/stores/usuario.js";
import PaginaPublica from "@/views/projeto/PaginaPublica.vue";


const routes = [
    { path: "/projetos", component: Projetos },
    { path: "/", component: Login },
    { path: "/cadastro", component: Cadastro },
    { path: "/portfolio/:id", component: PaginaPublica },
    {
        path: "/admin",
        component: Admin,
        meta: { requiresAuth: true },
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    const userStore = useUserStore();

    if (!userStore.loaded) {
        const unsubscribe = auth.onAuthStateChanged(user => {
            userStore.setUser(user);
            unsubscribe();
            next();
        });
        return;
    }

    if (to.meta.requiresAuth && !userStore.user) {
        next("/");
    } else if ((to.path === "/" || to.path === "/cadastro") && userStore.user) {
        next("/admin");
    } else {
        next();
    }
});


export default router;

