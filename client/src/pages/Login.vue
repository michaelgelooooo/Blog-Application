<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import notyf from "../notyf";
import api from "../api";

const router = useRouter();
const auth = useAuthStore();

const email = ref("");
const password = ref("");
const isSubmitting = ref(false);

const isEnabled = computed(() => email.value !== "" && password.value !== "");

async function login() {
	isSubmitting.value = true;

	try {
		const { data } = await api.post("/users/login", {
			email: email.value,
			password: password.value,
		});

		if (!data.access) {
			throw new Error("The server did not return an authentication token.");
		}

		await auth.login(data.access);
		notyf.success("Welcome back!");

		await router.push({ name: "home" });
	} catch (error) {
		notyf.error(error.response?.data?.error || error.message || "Unable to log in.");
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
								<p class="text-secondary">Log in to review, rank, and talk about your favorite manga.</p>
							</div>

							<form @submit.prevent="login">
								<div class="mb-3">
									<label for="email" class="form-label fw-semibold">Email Address</label>
									<input type="email" id="email" class="form-control form-control-lg" placeholder="Enter your email" v-model="email" required />
								</div>

								<div class="mb-4">
									<label for="password" class="form-label fw-semibold">Password</label>
									<input type="password" id="password" class="form-control form-control-lg" placeholder="Enter your password" v-model="password" required />
								</div>

								<button type="submit" class="btn btn-primary btn-lg w-100" :disabled="!isEnabled || isSubmitting">
									<span v-if="isSubmitting">
										<span class="spinner-border spinner-border-sm me-2"></span>
										LOGGING IN...
									</span>

									<span v-else>
										<i class="bi bi-box-arrow-in-right me-1"></i>
										LOG IN
									</span>
								</button>
							</form>

							<div class="text-center mt-4">
								<span class="text-secondary"> 
                                    New to Panel &amp; Ink? <router-link :to="{ name: 'register' }" class="text-primary fw-semibold text-decoration-none">Join the club</router-link>
                                </span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
