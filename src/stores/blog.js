import { defineStore } from "pinia";
import api from "../plugins/axios";
import { getCurrentInstance } from "vue";
import toastr from "toastr"

export const useBlogStore = defineStore("blog", {
  state: () => ({
    blogs: [],
    blog: null,
    pagination: {},
  }),
  actions: {
    get toastr() {
      const internalInstance = getCurrentInstance();
      return internalInstance?.appContext.config.globalProperties.$toastr;
    },

    async fetchBlogs(perPage = 5, page = 1) {
      try {
        const { data } = await api.get(`/blogs?per_page=${perPage}&page=${page}`);
        this.blogs = data.data.data;
        this.pagination = {
          current_page: data.data.current_page,
          per_page: data.data.per_page,
          total: data.data.total,
          last_page: data.data.last_page,
        };
      } catch (error) {
       toastr.error(error.response?.data?.message || "Failed to fetch blogs");
      }
    },

    async fetchBlog(id) {
      try {
        const { data } = await api.get(`/blogs/${id}`);
        this.blog = data.data;
      } catch (error) {
       toastr.error(error.response?.data?.message || "Failed to fetch blog details");
      }
    },

    async createBlog(payload) {
      try {
        const { data } = await api.post("/blogs", payload);
       toastr.success("Blog created successfully");
        this.fetchBlogs(this.pagination.current_page || 1);
        return data.data;
      } catch (error) {
       toastr.error(error.response?.data?.message || "Failed to create blog");
      }
    },

    async updateBlog(id, payload) {
      try {
        const { data } = await api.put(`/blogs/${id}`, payload);
       toastr.success("Blog updated successfully");
        this.fetchBlogs(this.pagination.current_page || 1);
        return data.data;
      } catch (error) {
       toastr.error(error.response?.data?.message || "Failed to update blog");
      }
    },

    async deleteBlog(id) {
      try {
        await api.delete(`/blogs/${id}`);
       toastr.success("Blog deleted successfully");
        this.fetchBlogs(this.pagination.current_page || 1);
      } catch (error) {
       toastr.error(error.response?.data?.message || "Failed to delete blog");
      }
    },
  },
});
