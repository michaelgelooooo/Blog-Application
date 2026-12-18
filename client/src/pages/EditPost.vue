<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import PostForm from "../components/PostForm.vue";
import notyf from "../notyf";
import api from "../api";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const post = ref(null);
const isLoading = ref(true);
const isSubmitting = ref(false);

// After a page refresh, the user's profile loads a moment after the app starts,
// so wait for it before deciding whether this user may edit the post
const isCheckingUser = computed(() => auth.isLoggedIn && !auth.user.id && !auth.isFetchingProfile);
const canEdit = computed(() => post.value && auth.user.id === post.value.author._id);

async function loadPost() {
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

async function updatePost(fields) {
	isSubmitting.value = true;

	try {
		await api.patch(`/posts/${post.value._id}`, fields);

		notyf.success("Post updated!");

		await router.push({ name: "post-details", params: { postId: post.value._id } });
	} catch (error) {
		notyf.error(error.response?.data?.error?.message || error.response?.data?.error || "Unable to update your post.");
	} finally {
		isSubmitting.value = false;
	}
}

onMounted(loadPost);
</script>

<template>
	<div class="container py-5">
		<div v-if="isLoading || isCheckingUser" class="text-center py-5">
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

		<div v-else-if="!canEdit" class="text-center py-5">
			<i class="bi bi-lock display-4 text-secondary"></i>
			<h4 class="fw-bold mt-3">You can only edit your own posts</h4>
			<p class="text-secondary">Only the author can make changes to this post.</p>
			<router-link :to="{ name: 'post-details', params: { postId: post._id } }" class="btn btn-primary"> Back to the post </router-link>
		</div>

		<div v-else class="row justify-content-center">
			<div class="col-lg-8">
				<h1 class="fw-bold mb-1">Edit Post</h1>
				<p class="text-secondary mb-4">Update your post and save your changes.</p>

				<div class="card border-0 shadow-sm">
					<div class="card-body p-4">
						<PostForm :initial-title="post.title" :initial-content="post.content" submit-label="Save changes" :cancel-to="{ name: 'post-details', params: { postId: post._id } }" :is-submitting="isSubmitting" @submit="updatePost" />
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
