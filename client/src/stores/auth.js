import { defineStore } from 'pinia';
import { computed, reactive } from 'vue';
import api from '../api';

export const useAuthStore = defineStore('auth', () => {

    const user = reactive({
        token: localStorage.getItem('token'),
        id: null,
        username: null,
        email: null,
        isAdmin: false
    });

    let isFetchingProfile = false;

    const isLoggedIn = computed(() => !!user.token);

    function clearUser() {
        localStorage.removeItem('token');

        user.token = null;
        user.id = null;
        user.username = null;
        user.email = null;
        user.isAdmin = false;
    }

    async function getProfile() {
        const token = localStorage.getItem('token');

        if (!token) {
            clearUser();
            return;
        }

        // Prevent concurrent requests from overwriting each other
        if (isFetchingProfile) {
            return;
        }

        isFetchingProfile = true;

        try {
            const { data } = await api.get('/users/profile');

            user.token = token;
            user.id = data.user._id;
            user.username = data.user.username;
            user.email = data.user.email;
            user.isAdmin = data.user.isAdmin;
        } catch (err) {
            // Clear user on ANY error, not just 401/403/404
            clearUser();
        } finally {
            isFetchingProfile = false;
        }
    }

    async function login(token) {
        localStorage.setItem('token', token);
        await getProfile();
    }

    function logout() {
        clearUser();
    }

    return {
        user,
        isLoggedIn,
        isFetchingProfile,
        getProfile,
        login,
        logout
    };
});