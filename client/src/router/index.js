import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

import Home from "../pages/Home.vue";
import PostDetails from "../pages/PostDetails.vue";
import Login from "../pages/Login.vue";
import Register from "../pages/Register.vue";
import NewPost from "../pages/NewPost.vue";
import EditPost from "../pages/EditPost.vue";
import NotFound from "../pages/NotFound.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: "/", name: "home", component: Home },
        { path: "/login", name: "login", component: Login, meta: { guestOnly: true } },
        { path: "/register", name: "register", component: Register, meta: { guestOnly: true } },
        { path: "/posts/new", name: "new-post", component: NewPost, meta: { requiresAuth: true } },
        { path: "/posts/:postId", name: "post-details", component: PostDetails },
        { path: "/posts/:postId/edit", name: "edit-post", component: EditPost, meta: { requiresAuth: true } },
        { path: "/:pathMatch(.*)*", name: "not-found", component: NotFound }
    ]
});

router.beforeEach((to) => {
    const auth = useAuthStore();

    if (to.meta.requiresAuth && !auth.isLoggedIn) {
        return { name: "login" };
    }

    if (to.meta.guestOnly && auth.isLoggedIn) {
        return { name: "home" };
    }
});

export default router;