<template>
  <div class="container py-4">
    <h1 class="mb-4">Blogs</h1>

    <div class="row">
      <div 
        class="col-md-6 mb-4" 
        v-for="blog in blogs" 
        :key="blog.id"
      >
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">{{ blog.title }}</h5>
            <p class="card-text">{{ blog.content }}</p>
          </div>
          <div class="card-footer d-flex justify-content-between align-items-center">
            <small class="text-muted">
              By: {{ blog.user?.name || "N/A" }} | 
              <span :class="blog.is_published ? 'badge bg-success' : 'badge bg-secondary'">
                {{ blog.is_published ? "Published" : "Draft" }}
              </span>
            </small>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useBlogStore } from '../stores/blog';
import toastr from 'toastr';

toastr.options = {
  positionClass: 'toast-top-right',
  closeButton: true,
  progressBar: true,
  timeOut: '3000',
};

const blogStore = useBlogStore();
const { blogs, fetchBlogs, deleteBlog } = blogStore;

const handleDelete = async (id) => {
  if (confirm("Are you sure you want to delete this blog?")) {
    await deleteBlog(id);
    toastr.success("Blog deleted successfully!");
    fetchBlogs();
  }
};

onMounted(() => {
  fetchBlogs();
});
</script>

<style scoped>
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-5px);
}
</style>
