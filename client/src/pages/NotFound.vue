<template>
	<section class="auth-section d-flex align-items-center">
		<div class="container text-center py-5">
			<p class="display-1 fw-bold text-primary mb-0">404</p>
			<h2 class="fw-bold mb-3">This panel is missing</h2>
			<p class="text-secondary mb-4">The page you're looking for doesn't exist or may have been moved.</p>

			<router-link :to="{ name: 'home' }" class="btn btn-primary btn-lg">
				<i class="bi bi-house me-1"></i>
				Back to Home
			</router-link>
		</div>
	</section>
</template>
