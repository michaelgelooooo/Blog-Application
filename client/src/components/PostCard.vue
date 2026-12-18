<script setup>
import { formatDate } from "../utils/formatDate";

defineProps({
	post: {
		type: Object,
		required: true,
	},
});

function getExcerpt(content, maxLength = 140) {
	if (content.length <= maxLength) {
		return content;
	}

	return content.slice(0, maxLength).trimEnd() + "...";
}
</script>

<template>
	<div class="card h-100 border-0 shadow-sm">
		<div class="card-body d-flex flex-column">
			<h5 class="card-title fw-bold">
				<router-link :to="{ name: 'post-details', params: { postId: post._id } }" class="text-decoration-none text-reset stretched-link">
					{{ post.title }}
				</router-link>
			</h5>

			<p class="card-text text-secondary flex-grow-1">{{ getExcerpt(post.content) }}</p>

			<div class="small text-secondary d-flex justify-content-between align-items-center">
				<span> <i class="bi bi-person me-1"></i>{{ post.author.username }} &middot; {{ formatDate(post.createdAt) }} </span>
				<span> <i class="bi bi-chat me-1"></i>{{ post.comments.length }} </span>
			</div>
		</div>
	</div>
</template>
