<template>
  <div>
    <h2 class="mb-4">User Management</h2>

    <!-- Create User Form -->
    <div class="card mb-4 p-3">
      <h5>Create User</h5>
      <form @submit.prevent="create">
        <div class="mb-2">
          <input v-model="form.name" type="text" placeholder="Name" class="form-control" required />
        </div>
        <div class="mb-2">
          <input v-model="form.email" type="email" placeholder="Email" class="form-control" required />
        </div>
        <div class="mb-2">
          <input v-model="form.password" type="password" placeholder="Password" class="form-control" required />
        </div>
        <button class="btn btn-primary">Create</button>
      </form>
    </div>

    <!-- User Table -->
    <div class="card p-3">
      <h5>Users</h5>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in store.users" :key="user.id">
            <td>{{ user.id }}</td>
            <td v-if="editUser?.id !== user.id">{{ user.name }}</td>
            <td v-else>
              <input v-model="editUser.name" class="form-control" />
            </td>

            <td v-if="editUser?.id !== user.id">{{ user.email }}</td>
            <td v-else>
              <input v-model="editUser.email" class="form-control" />
            </td>

            <td>
              <template v-if="!user.is_admin">
                <button 
                  v-if="editUser?.id !== user.id" 
                  class="btn btn-sm btn-warning me-2" 
                  @click="startEdit(user)">
                  Edit
                </button>
                <button 
                  v-else 
                  class="btn btn-sm btn-success me-2" 
                  @click="update(user.id)">
                  Save
                </button>
                <button class="btn btn-sm btn-danger" @click="remove(user.id)">
                  Delete
                </button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <nav>
        <ul class="pagination">
          <li
            class="page-item"
            :class="{ disabled: store.pagination.current_page === 1 }"
          >
            <a class="page-link" href="#" @click.prevent="changePage(store.pagination.current_page - 1)">
              Previous
            </a>
          </li>

          <li
            class="page-item"
            v-for="page in totalPages"
            :key="page"
            :class="{ active: page === store.pagination.current_page }"
          >
            <a class="page-link" href="#" @click.prevent="changePage(page)">{{ page }}</a>
          </li>

          <li
            class="page-item"
            :class="{ disabled: store.pagination.current_page === totalPages }"
          >
            <a class="page-link" href="#" @click.prevent="changePage(store.pagination.current_page + 1)">
              Next
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../stores/user'

const store = useUserStore()

// Create form
const form = ref({ name: '', email: '', password: '' })

const create = async () => {
  await store.createUser(form.value)
  form.value = { name: '', email: '', password: '' }
}

// Edit form
const editUser = ref(null)

const startEdit = (user) => {
  editUser.value = { ...user }
}

const update = async (id) => {
  await store.updateUser(id, editUser.value)
  editUser.value = null
}

const remove = async (id) => {
  if (confirm('Are you sure you want to delete this user?')) {
    await store.deleteUser(id)
  }
}

const changePage = (page) => {
  store.fetchUsers(page)
}

const totalPages = computed(() => {
  const total = store.pagination.total || 0
  const perPage = store.pagination.per_page || 1
  return Math.ceil(total / perPage)
})

onMounted(() => {
  store.fetchUsers()
})
</script>
