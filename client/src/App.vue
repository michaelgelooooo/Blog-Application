<script setup>
import { onBeforeMount } from "vue";
import { useAuthStore } from "./stores/auth";
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";

const { getProfile } = useAuthStore();

onBeforeMount(() => {
	getProfile();
});
</script>

<template>
	<Navbar />

	<main id="main-container" class="bg-light">
		<router-view />
	</main>

	<Footer />
</template>
