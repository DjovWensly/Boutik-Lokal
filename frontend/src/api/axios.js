import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // adapter selon ton XAMPP / artisan serve
})

// Ajoute automatiquement le token Sanctum aux requêtes admin, une fois connecté
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('boutik_lokal_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
