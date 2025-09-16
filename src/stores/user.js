import { defineStore } from "pinia"
import api from "../plugins/axios"
import toastr from "toastr"

export const useUserStore = defineStore("user", {
  state: () => ({
    users: [],
    pagination: {},
  }),
  actions: {
    async fetchUsers(page = 1) {
      const { data } = await api.get(`/users?page=${page}`)
      this.users = data.data.data
      this.pagination = {
        current_page: data.data.current_page,
        per_page: data.data.per_page,
        total: data.data.total,
        last_page: data.data.last_page,
      }
    },
    async createUser(payload) {
      try {
        const { data } = await api.post("/users", payload)
        await this.fetchUsers(this.pagination.current_page)
        toastr.success("User created successfully")
        return data.data
      } catch (err) {
        toastr.error(err.response?.data?.message || "Failed to create user")
      }
    },
    async updateUser(id, payload) {
      try {
        const { data } = await api.put(`/users/${id}`, payload)
        await this.fetchUsers(this.pagination.current_page)
        toastr.success("User updated successfully")
        return data.data
      } catch (err) {
        toastr.error(err.response?.data?.message || "Failed to update user")
      }
    },
    async deleteUser(id) {
      try {
        await api.delete(`/users/${id}`)
        await this.fetchUsers(this.pagination.current_page)
        toastr.success("User deleted successfully")
      } catch (err) {
        toastr.error(err.response?.data?.message || "Failed to delete user")
      }
    },
  },
})
