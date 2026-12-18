<script setup>
import { computed, ref } from "vue";
import notyf from "../notyf";
import api from "../api";

const props = defineProps({
	postId: {
		type: String,
		required: true,
	},
});

const emit = defineEmits(["added"]);

const comment = ref("");
const isSubmitting = ref(false);

const isEnabled = computed(() => comment.value.trim() !== "");

async function submit() {
	isSubmitting.value = true;

	try {
		await api.post(`/posts/${props.postId}/comments`, {
			comment: comment.value.trim(),
		});

		comment.value = "";
		emit("added");
	} catch (error) {
		notyf.error(error.response?.data?.error?.message || error.response?.data?.error || "Unable to post your comment.");
	} finally {
		isSubmitting.value = false;
	}
}
</script>

<template>
	<form @submit.prevent="submit">
		<label for="comment" class="visually-hidden">Comment</label>
		<textarea id="comment" class="form-control mb-2" rows="3" placeholder="Share your thoughts..." v-model="comment" required></textarea>

		<button type="submit" class="btn btn-primary" :disabled="!isEnabled || isSubmitting">
			<span v-if="isSubmitting">
				<span class="spinner-border spinner-border-sm me-2"></span>
				Posting...
			</span>
			<span v-else>
				<i class="bi bi-chat-dots me-1"></i>
				Post comment
			</span>
		</button>
	</form>
</template>
