<template>
  <div class="container py-4">
    <nav v-if="auth.user" class="nav nav-pills mb-4">
      <router-link class="nav-link" to="/">Dashboard</router-link>

      <router-link v-if="auth.user?.is_admin" class="nav-link" to="/users">
        Users
      </router-link>

      <router-link class="nav-link" to="/blogs">Blogs</router-link>
      <div class="ms-auto d-flex align-items-center">
        <span class="me-2">Hello, {{ auth.user.name }}</span>
        <button class="btn btn-danger" @click="logout">Logout</button>
      </div>
    </nav>

    <router-view />
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();

const logout = () => {
  auth.logout();
  router.push('/login');
};
</script>

<style scoped>
.nav {
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
