<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import notyf from "../notyf";
import api from "../api";

const router = useRouter();

const username = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const isSubmitting = ref(false);

const isEnabled = computed(() => [username, email, password, confirmPassword].every((field) => field.value.trim() !== ""));

async function register() {
	if (password.value !== confirmPassword.value) {
		notyf.error("Passwords do not match.");
		return;
	}

	isSubmitting.value = true;

	try {
		await api.post("/users/register", {
			username: username.value.trim(),
			email: email.value.trim(),
			password: password.value,
		});

		notyf.success("Account created! You can log in now.");

		await router.push({ name: "login" });
	} catch (error) {
		notyf.error(error.response?.data?.error?.message || error.response?.data?.error || "Unable to create your account. Please try again.");
	} finally {
		isSubmitting.value = false;
	}
}
</script>

<template>
	<section class="auth-section d-flex align-items-center">
		<div class="container">
			<div class="row justify-content-center align-items-center py-5">
				<div class="col-md-8 col-lg-5 col-xl-4">
					<div class="card border-0 shadow rounded-4">
						<div class="card-body p-4 p-md-5">
							<div class="text-center mb-4">
								<h2 class="fw-bold text-primary">Panel &amp; Ink</h2>
								<p class="text-secondary">Create an account to share reviews, lists, and hot takes.</p>
							</div>

							<form @submit.prevent="register">
								<div class="mb-3">
									<label for="username" class="form-label fw-semibold">Username</label>
									<input type="text" id="username" class="form-control form-control-lg" placeholder="Choose a username" v-model="username" required />
								</div>

								<div class="mb-3">
									<label for="email" class="form-label fw-semibold">Email Address</label>
									<input type="email" id="email" class="form-control form-control-lg" placeholder="Enter your email" v-model="email" required />
								</div>

								<div class="mb-3">
									<label for="password" class="form-label fw-semibold">Password</label>
									<input type="password" id="password" class="form-control form-control-lg" placeholder="Create a password" v-model="password" required />
								</div>

								<div class="mb-4">
									<label for="confirmPassword" class="form-label fw-semibold">Confirm Password</label>
									<input type="password" id="confirmPassword" class="form-control form-control-lg" placeholder="Confirm your password" v-model="confirmPassword" required />
								</div>

								<button type="submit" class="btn btn-primary btn-lg w-100" :disabled="!isEnabled || isSubmitting">
									<span v-if="isSubmitting">
										<span class="spinner-border spinner-border-sm me-2"></span>
										Creating account...
									</span>

									<span v-else>
										<i class="bi bi-person-plus me-1"></i>
										REGISTER
									</span>
								</button>
							</form>

							<div class="text-center mt-4">
								<span class="text-secondary">
									Already have an account?
									<router-link :to="{ name: 'login' }" class="text-primary fw-semibold text-decoration-none">Log in</router-link>
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
