import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 120000, // 2 minutes — free LLMs can be slow
})

api.interceptors.request.use(req => {
  console.log(`[API] ${req.method?.toUpperCase()} ${req.url}`)
  return req
})

api.interceptors.response.use(
  res => res,
  err => {
    const msg = err.response?.data?.detail || err.message || 'Something went wrong'
    console.error('[API Error]', msg)
    return Promise.reject(new Error(msg))
  }
)

export const getRoles          = ()                      => api.get('/roles').then(r => r.data)
export const checkHealth       = ()                      => api.get('/health').then(r => r.data)
export const generateQuestions = (role, level, count=5)  => api.post('/questions', { role, level, count }).then(r => r.data)
export const evaluateAnswer    = (role, question, answer) => api.post('/evaluate', { role, question, answer }).then(r => r.data)