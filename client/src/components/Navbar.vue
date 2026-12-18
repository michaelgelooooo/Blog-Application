<script setup>
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();
const router = useRouter();

function handleLogout() {
    auth.logout();
    router.push({ name: "home" });
}
</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
            <router-link class="navbar-brand fw-bold fs-3" :to="{ name: 'home' }">
                <i class="bi bi-book me-1"></i> Panel &amp; Ink
            </router-link>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav ms-auto align-items-lg-center">
                    <template v-if="auth.isLoggedIn">
                        <li class="nav-item">
                            <router-link :to="{ name: 'new-post' }" class="nav-link">
                                <i class="bi bi-pencil-square me-1"></i>
                                New Post
                            </router-link>
                        </li>
                        <li v-if="auth.user.username" class="nav-item">
                            <span class="nav-link text-white">
                                <i class="bi bi-person-circle me-1"></i>
                                {{ auth.user.username }}
                            </span>
                        </li>
                        <li class="nav-item">
                            <button type="button" class="nav-link border-0 bg-transparent" @click="handleLogout">
                                <i class="bi bi-box-arrow-right me-1"></i>
                                Logout
                            </button>
                        </li>
                    </template>

                    <template v-else>
                        <li class="nav-item">
                            <router-link :to="{ name: 'login' }" class="nav-link">
                                <i class="bi bi-box-arrow-in-right me-1"></i>
                                Login
                            </router-link>
                        </li>
                        <li class="nav-item">
                            <router-link :to="{ name: 'register' }" class="nav-link">
                                <i class="bi bi-person-plus me-1"></i>
                                Register
                            </router-link>
                        </li>
                    </template>
                </ul>
            </div>
        </div>
    </nav>
</template>