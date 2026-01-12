import axios from "axios";

const API = axios.create({
    baseURL: 'http://localhost:3000/api',
})

export const flightApi = {
    getAll: () => API.get('/flights').then(res => res.data),
    create: (data: any) => API.post('/flights', data).then(res => res.data),
    delete: (id: number) => API.delete(`/flights/${id}`),
    update: (id: number, data: any) => API.patch(`/flights/${id}`, data).then(res => res.data),
}

export const userApi = {
    getAll: () => API.get('/users').then(res => res.data),
    create: (data: any) => API.post(`/users`, data).then(res => res.data),
    delete: (id: number) => API.delete(`/users/${id}`).then(res => res.data),
    update: (id: number, data: any) => API.patch(`/users/${id}`, data).then(res => res.data),
}