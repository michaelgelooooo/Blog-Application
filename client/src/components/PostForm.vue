<script setup>
import { computed, ref } from "vue";

const props = defineProps({
	// Starting values: empty for a new post, the existing post when editing
	initialTitle: {
		type: String,
		default: "",
	},
	initialContent: {
		type: String,
		default: "",
	},
	submitLabel: {
		type: String,
		default: "Publish",
	},
	cancelTo: {
		type: Object,
		required: true,
	},
	isSubmitting: {
		type: Boolean,
		default: false,
	},
});

const emit = defineEmits(["submit"]);

const title = ref(props.initialTitle);
const content = ref(props.initialContent);

const isEnabled = computed(() => title.value.trim() !== "" && content.value.trim() !== "");

function submit() {
	emit("submit", {
		title: title.value.trim(),
		content: content.value.trim(),
	});
}
</script>

<template>
	<form @submit.prevent="submit">
		<div class="mb-3">
			<label for="title" class="form-label fw-semibold">Title</label>
			<input type="text" id="title" class="form-control form-control-lg" placeholder="Give your post a title" v-model="title" required />
		</div>

		<div class="mb-4">
			<label for="content" class="form-label fw-semibold">Content</label>
			<textarea id="content" class="form-control" rows="12" placeholder="Write your review, list, or hot take..." v-model="content" required></textarea>
		</div>

		<div class="d-flex gap-2">
			<button type="submit" class="btn btn-primary btn-lg" :disabled="!isEnabled || isSubmitting">
				<span v-if="isSubmitting">
					<span class="spinner-border spinner-border-sm me-2"></span>
					Saving...
				</span>
				<span v-else>{{ submitLabel }}</span>
			</button>

			<router-link :to="cancelTo" class="btn btn-outline-secondary btn-lg">Cancel</router-link>
		</div>
	</form>
</template>
