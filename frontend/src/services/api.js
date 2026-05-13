import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = 'Bearer ' + token
  }
  return config
})

const p = 'post'
export const authService = {
  register: (data) => api[p]('/register', data),
  login: (data) => api[p]('/login', data),
  logout: () => api[p]('/logout'),
  getUser: () => api.get('/user'),
}

export const teacherService = {
  getAll: (params) => api.get('/teachers', { params }),
  getOne: (id) => api.get('/teachers/' + id),
}

export const bookingService = {
  getAll: () => api.get('/bookings'),
  create: (data) => api[p]('/bookings', data),
}

export default api