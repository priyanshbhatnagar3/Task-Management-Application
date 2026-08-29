import apiClient from './client.js';
import { ApiResponse, User } from '../types/index.js';

export const usersApi = {
  async getProfile() {
    const res = await apiClient.get<ApiResponse<User>>('/users/profile');
    return res.data;
  },

  async updateProfile(data: {
    name?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  }) {
    const res = await apiClient.put<ApiResponse<User>>('/users/profile', data);
    return res.data;
  },
};
