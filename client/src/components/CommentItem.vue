<script setup>
import { formatDate } from "../utils/formatDate";

defineProps({
	comment: {
		type: Object,
		required: true,
	},
});
</script>

<template>
	<div class="border-bottom py-3">
		<div class="small text-secondary mb-1">
			<i class="bi bi-person me-1"></i>
			<span class="fw-semibold">{{ comment.user?.username || 'Deleted User' }}</span>
			&middot; {{ formatDate(comment.createdAt) }}
		</div>

		<p class="post-content mb-0">{{ comment.comment }}</p>
	</div>
</template>
