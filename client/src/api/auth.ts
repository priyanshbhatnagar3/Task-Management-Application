import apiClient from './client.js';
import { ApiResponse, User } from '../types/index.js';

export interface AuthResponseData {
  user: User;
  token: string;
}

export const authApi = {
  async register(data: { name: string; email: string; password: string; confirmPassword?: string }) {
    const res = await apiClient.post<ApiResponse<AuthResponseData>>('/auth/register', data);
    return res.data;
  },

  async login(data: { email: string; password: string }) {
    const res = await apiClient.post<ApiResponse<AuthResponseData>>('/auth/login', data);
    return res.data;
  },

  async getMe() {
    const res = await apiClient.get<ApiResponse<{ user: User }>>('/auth/me');
    return res.data;
  },

  async logout() {
    try {
      await apiClient.post<ApiResponse>('/auth/logout');
    } catch {
      // Ignore errors on logout
    }
  },
};
