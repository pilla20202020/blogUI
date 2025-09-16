<template>
  <div class="blog-crud container py-4">
    <h2 class="mb-4">Blog Management</h2>

    <!-- Create / Update Form -->
    <div class="card mb-4 p-4 shadow-sm">
      <h5 class="mb-3">{{ form.id ? "Update Blog" : "Create Blog" }}</h5>
      <form @submit.prevent="saveBlog">
        <div class="mb-3">
          <input v-model="form.title" type="text" placeholder="Title" class="form-control" required />
        </div>
        <div class="mb-3">
          <textarea v-model="form.content" placeholder="Content" class="form-control" rows="4" required></textarea>
        </div>
        <div class="form-check mb-3">
          <input v-model="form.is_published" type="checkbox" class="form-check-input" id="publishedCheck">
          <label class="form-check-label" for="publishedCheck">Published</label>
        </div>
        <button type="submit" class="btn btn-primary me-2">
          {{ form.id ? "Update Blog" : "Create Blog" }}
        </button>
        <button v-if="form.id" type="button" class="btn btn-secondary" @click="resetForm">Cancel</button>
      </form>
    </div>

    <!-- Blog Table -->
    <div class="card p-3 shadow-sm">
      <h5 class="mb-3">Blog List</h5>
      <table class="table table-hover table-bordered align-middle">
        <thead class="table-light">
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Content</th>
            <th>Author</th>
            <th>Published</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="blog in blogs" :key="blog.id">
            <td>{{ blog.id }}</td>
            <td>{{ blog.title }}</td>
            <td>{{ blog.content }}</td>
            <td>{{ blog.user?.name || "N/A" }}</td>
            <td>
              <span :class="blog.is_published ? 'badge bg-success' : 'badge bg-secondary'">
                {{ blog.is_published ? "Published" : "Draft" }}
              </span>
            </td>
            <td>
              <template v-if="auth.user?.is_admin || blog.user_id === auth.user?.id">
                <button class="btn btn-sm btn-warning me-1" @click="editBlog(blog)">
                  <i class="bi bi-pencil-square"></i> Edit
                </button>
                <button class="btn btn-sm btn-danger" @click="deleteBlog(blog.id)">
                  <i class="bi bi-trash"></i> Delete
                </button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <nav v-if="pagination.total > pagination.per_page">
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{ disabled: pagination.current_page === 1 }">
            <a class="page-link" href="#" @click.prevent="changePage(pagination.current_page - 1)">Previous</a>
          </li>

          <li class="page-item" v-for="page in totalPages" :key="page"
            :class="{ active: page === pagination.current_page }">
            <a class="page-link" href="#" @click.prevent="changePage(page)">{{ page }}</a>
          </li>

          <li class="page-item" :class="{ disabled: pagination.current_page === pagination.last_page }">
            <a class="page-link" href="#" @click.prevent="changePage(pagination.current_page + 1)">Next</a>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useBlogStore } from '../stores/blog';
import { useAuthStore } from '../stores/auth';
const auth = useAuthStore();

const blogStore = useBlogStore();
const blogs = ref([]);
const pagination = ref({
  current_page: 1,
  per_page: 5,
  total: 0,
  last_page: 1
});

const form = ref({ id: null, title: '', content: '', is_published: false });

const fetchBlogs = async (page = 1) => {
  await blogStore.fetchBlogs(pagination.value.per_page, page);
  blogs.value = blogStore.blogs;
  pagination.value = blogStore.pagination;
};

const editBlog = (blog) => {
  form.value = { ...blog };
};

const saveBlog = async () => {
  if (form.value.id) {
    await blogStore.updateBlog(form.value.id, form.value);
  } else {
    await blogStore.createBlog(form.value);
  }
  resetForm();
  fetchBlogs(pagination.value.current_page);
};

const deleteBlog = async (id) => {
  if (confirm('Are you sure you want to delete this blog?')) {
    await blogStore.deleteBlog(id);
    fetchBlogs(pagination.value.current_page);
  }
};

const resetForm = () => {
  form.value = { id: null, title: '', content: '', is_published: false };
};

const changePage = (page) => {
  fetchBlogs(page);
};

const totalPages = computed(() => Math.ceil(pagination.value.total / pagination.value.per_page));

onMounted(() => {
  fetchBlogs();
});
</script>

<style scoped>
.blog-crud {
  max-width: 900px;
  margin: auto;
}

button i {
  margin-right: 3px;
}
</style>
