<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import PostForm from "../components/PostForm.vue";
import notyf from "../notyf";
import api from "../api";

const router = useRouter();

const isSubmitting = ref(false);

async function createPost(fields) {
	isSubmitting.value = true;

	try {
		const { data } = await api.post("/posts", fields);

		notyf.success("Post published!");

		await router.push({ name: "post-details", params: { postId: data._id } });
	} catch (error) {
		notyf.error(error.response?.data?.error?.message || error.response?.data?.error || "Unable to publish your post.");
	} finally {
		isSubmitting.value = false;
	}
}
</script>

<template>
	<div class="container py-5">
		<div class="row justify-content-center">
			<div class="col-lg-8">
				<h1 class="fw-bold mb-1">New Post</h1>
				<p class="text-secondary mb-4">Share a review, a list, or a hot take with the community.</p>

				<div class="card border-0 shadow-sm">
					<div class="card-body p-4">
						<PostForm submit-label="Publish" :cancel-to="{ name: 'home' }" :is-submitting="isSubmitting" @submit="createPost" />
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
