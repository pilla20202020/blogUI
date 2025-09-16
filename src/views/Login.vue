<template>
  <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card p-4 shadow" style="width: 100%; max-width: 400px;">
      <h3 class="text-center mb-4">Login</h3>

      <form @submit.prevent="loginUser">
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input
            v-model="email"
            type="email"
            id="email"
            placeholder="Enter your email"
            class="form-control"
            required
          />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input
            v-model="password"
            type="password"
            id="password"
            placeholder="Enter your password"
            class="form-control"
            required
          />
        </div>

        <button type="submit" class="btn btn-primary w-100">Login</button>
      </form>

      <!-- Dummy Credentials -->
      <div class="mt-4 p-3 bg-light border rounded">
        <h6>Test Login Credentials</h6>
        <ul class="mb-0">
          <li><strong>Admin:</strong> admin@test.com / Apple@123</li>
          <li><strong>User:</strong> user1@test.com / Apple@123</li>
        </ul>
      </div>

      <p class="text-center mt-3 text-muted">&copy; 2025 Blog Management</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import toastr from 'toastr';

const email = ref('');
const password = ref('');
const auth = useAuthStore();
const router = useRouter();

const loginUser = async () => {
  try {
    await auth.login(email.value, password.value);
    toastr.success('Login successful!');
    router.push('/dashboard');
  } catch (err) {
    toastr.error(err.response?.data?.message || 'Login failed');
  }
};
</script>

<style scoped>
body {
  margin: 0;
}

.card {
  border-radius: 12px;
}

input:focus {
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.btn-primary {
  font-weight: 500;
}

.bg-light {
  background-color: #f8f9fa !important;
}
</style>
