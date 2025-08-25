import { http } from '@/utils/request.js'

export const orderApi = {
  create: (payload) => http.post('/api/orders', payload),
  list: () => http.get('/api/orders'),
  detail: (id) => http.get(`/api/orders/${id}`),
  cancel: (id) => http.post(`/api/orders/${id}/cancel`),
  pay: (id, method) => http.post(`/api/orders/${id}/pay`, { method })
} 