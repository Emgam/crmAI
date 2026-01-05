import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

import type { Client, CreateClientDto, UpdateClientDto } from '../types';

export type { Client, CreateClientDto, UpdateClientDto };

export const clientService = {
  getAll: async (priority?: string, search?: string) => {
    const params: any = {};
    if (priority) params.priority = priority;
    if (search) params.search = search;
    const response = await api.get<Client[]>('/clients', { params });
    return response.data;
  },
  create: async (data: CreateClientDto) => {
    const response = await api.post<Client>('/clients', data);
    return response.data;
  },
  update: async (id: string, data: UpdateClientDto) => {
    const response = await api.put<Client>(`/clients/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    await api.delete(`/clients/${id}`);
  },
  analyze: async (id: string) => {
    const response = await api.post<Client>(`/clients/${id}/analyze`);
    return response.data;
  },
};
