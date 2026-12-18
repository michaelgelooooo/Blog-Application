<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { formatDate } from "../utils/formatDate";
import CommentForm from "../components/CommentForm.vue";
import CommentItem from "../components/CommentItem.vue";
import notyf from "../notyf";
import api from "../api";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const post = ref(null);
const isLoading = ref(true);
const isDeleting = ref(false);

const isAuthor = computed(() => post.value && auth.user.id === post.value.author._id);
const canDelete = computed(() => isAuthor.value || auth.user.isAdmin);

async function loadPost() {
	// Prevent concurrent loads
	if (isLoading.value) {
		return;
	}

	isLoading.value = true;

	try {
		const { data } = await api.get(`/posts/${route.params.postId}`);
		post.value = data.post;
	} catch (error) {
		// 404 (no such post) and 400 (invalid id) both show the "not found" message below
		if (![400, 404].includes(error.response?.status)) {
			notyf.error(error.response?.data?.error || "Unable to load this post.");
		}
	} finally {
		isLoading.value = false;
	}
}

async function deletePost() {
	if (!window.confirm("Delete this post? This can't be undone.")) {
		return;
	}

	isDeleting.value = true;

	try {
		await api.delete(`/posts/${post.value._id}`);
		notyf.success("Post deleted.");

		await router.push({ name: "home" });
	} catch (error) {
		notyf.error(error.response?.data?.error || "Unable to delete this post.");
	} finally {
		isDeleting.value = false;
	}
}

onMounted(loadPost);
</script>

<template>
	<div class="container py-5">
		<div v-if="isLoading" class="text-center py-5">
			<div class="spinner-border text-primary" role="status">
				<span class="visually-hidden">Loading...</span>
			</div>
		</div>

		<div v-else-if="!post" class="text-center py-5">
			<i class="bi bi-journal-x display-4 text-secondary"></i>
			<h4 class="fw-bold mt-3">Post not found</h4>
			<p class="text-secondary">This post doesn't exist or may have been deleted.</p>
			<router-link :to="{ name: 'home' }" class="btn btn-primary">Back to Home</router-link>
		</div>

		<div v-else class="row justify-content-center">
			<div class="col-lg-8">
				<router-link :to="{ name: 'home' }" class="text-decoration-none"> <i class="bi bi-arrow-left me-1"></i>Back to posts </router-link>

				<article class="mt-4">
					<h1 class="fw-bold mb-2">{{ post.title }}</h1>

					<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
						<span class="text-secondary"> <i class="bi bi-person me-1"></i>{{ post.author.username }} &middot; {{ formatDate(post.createdAt) }} </span>

						<div v-if="canDelete" class="d-flex gap-2">
							<router-link v-if="isAuthor" :to="{ name: 'edit-post', params: { postId: post._id } }" class="btn btn-outline-primary btn-sm"> <i class="bi bi-pencil me-1"></i>Edit </router-link>

							<button type="button" class="btn btn-outline-danger btn-sm" :disabled="isDeleting" @click="deletePost">
								<i class="bi bi-trash me-1"></i>
								{{ isDeleting ? "Deleting..." : "Delete" }}
							</button>
						</div>
					</div>

					<p class="post-content fs-5">{{ post.content }}</p>
				</article>

				<hr class="my-5" />

				<section>
					<h4 class="fw-bold mb-4">Comments ({{ post.comments.length }})</h4>

					<CommentForm v-if="auth.isLoggedIn" :post-id="post._id" @added="loadPost" />
					<p v-else class="text-secondary"><router-link :to="{ name: 'login' }">Log in</router-link> to join the discussion.</p>

					<p v-if="post.comments.length === 0" class="text-secondary mt-4">No comments yet. Start the discussion.</p>

					<div v-else class="mt-4">
						<CommentItem v-for="comment in post.comments" :key="comment._id" :comment="comment" />
					</div>
				</section>
			</div>
		</div>
	</div>
</template>
