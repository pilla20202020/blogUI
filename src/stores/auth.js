import { defineStore } from "pinia";
import api from "../plugins/axios";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: localStorage.getItem("token") || null,
  }),
  actions: {
    async login(email, password) {
      const response = await api.post("/login", { email, password });
      this.token = response.data.data.access_token;
      this.user = response.data.data.user; // make sure API returns user with is_admin
      localStorage.setItem("token", this.token);

      // Set Authorization header globally
      api.defaults.headers.common["Authorization"] = `Bearer ${this.token}`;
    },
    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
      delete api.defaults.headers.common["Authorization"];
    },
    async fetchUser() {
      if (!this.token) return;

      try {
        api.defaults.headers.common["Authorization"] = `Bearer ${this.token}`;

        const response = await api.get("/me"); // your API endpoint to get authenticated user
        this.user = response.data.data;
      } catch (err) {
        this.logout();
      }
    },
  },
});
