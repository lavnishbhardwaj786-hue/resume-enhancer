import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000'
})

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth
export const registerUser = (data: { name: string; email: string; password: string }) =>
  api.post('/auth/register', data)

export const loginUser = (data: { email: string; password: string }) =>
  api.post('/auth/login', data)

// Cards
export const getAllCards = () =>
  api.get('/card/all')

export const searchCards = (query: string) =>
  api.get(`/card/search?q=${encodeURIComponent(query)}`)

export const getCard = (id: string) =>
  api.get(`/card/${id}`)

export const createCard = (data: {
  jdText: string
  notes?: string
  salaryRange?: string
  jdLink?: string
}) => api.post('/card/create', data)

export const updateCardStatus = (id: string, status: string) =>
  api.patch(`/card/${id}/status`, { status })

export const deleteCard = (id: string) =>
  api.delete(`/card/${id}`)