<script setup>
import { onMounted, ref } from "vue";
import { useAuthStore } from "../stores/auth";
import PostCard from "../components/PostCard.vue";
import notyf from "../notyf";
import api from "../api";

const auth = useAuthStore();

const posts = ref([]);
const isLoading = ref(true);

onMounted(async () => {
	try {
		const { data } = await api.get("/posts");
		posts.value = data.posts;
	} catch (error) {
		notyf.error(error.response?.data?.error || "Unable to load posts.");
	} finally {
		isLoading.value = false;
	}
});
</script>

<template>
	<div class="container py-5">
		<div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
			<div>
				<h1 class="fw-bold mb-1">Latest Posts</h1>
				<p class="text-secondary mb-0">Reviews, lists, and hot takes from manga readers.</p>
			</div>

			<router-link v-if="auth.isLoggedIn" :to="{ name: 'new-post' }" class="btn btn-primary">
				<i class="bi bi-pencil-square me-1"></i>
				New Post
			</router-link>
		</div>

		<div v-if="isLoading" class="text-center py-5">
			<div class="spinner-border text-primary" role="status">
				<span class="visually-hidden">Loading...</span>
			</div>
		</div>

		<div v-else-if="posts.length === 0" class="text-center py-5">
			<i class="bi bi-journal-x display-4 text-secondary"></i>
			<h4 class="fw-bold mt-3">No posts yet</h4>
			<p class="text-secondary">Be the first to review your favorite series.</p>

			<router-link v-if="auth.isLoggedIn" :to="{ name: 'new-post' }" class="btn btn-primary"> Write a post </router-link>
			<router-link v-else :to="{ name: 'login' }" class="btn btn-primary"> Log in to write a post </router-link>
		</div>

		<div v-else class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
			<div v-for="post in posts" :key="post._id" class="col">
				<PostCard :post="post" />
			</div>
		</div>
	</div>
</template>
