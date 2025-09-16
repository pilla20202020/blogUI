import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { useAuthStore } from "./stores/auth"
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'toastr/build/toastr.min.css'
import toastr from 'toastr'


toastr.options = {
  positionClass: 'toast-top-right',
  closeButton: true,
  progressBar: true,
  timeOut: '3000',
}


const app = createApp(App)
const pinia = createPinia()

app.config.globalProperties.$toastr = toastr

// Register Pinia first, then router, then mount
app.use(pinia)
app.use(router)

const auth = useAuthStore()
auth.fetchUser()

app.mount('#app')
