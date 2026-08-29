import apiClient from './client.js';
import { ApiResponse, FilterParams, Task, TaskPriority, TaskStatus, TaskStats } from '../types/index.js';

export const tasksApi = {
  async getTasks(params?: FilterParams) {
    const cleanParams: Record<string, string | number> = {};
    if (params) {
      if (params.status && params.status !== 'ALL') cleanParams.status = params.status;
      if (params.priority && params.priority !== 'ALL') cleanParams.priority = params.priority;
      if (params.search && params.search.trim() !== '') cleanParams.search = params.search.trim();
      if (params.sortBy) cleanParams.sortBy = params.sortBy;
      if (params.sortOrder) cleanParams.sortOrder = params.sortOrder;
      if (params.page) cleanParams.page = params.page;
      if (params.limit) cleanParams.limit = params.limit;
    }

    const res = await apiClient.get<ApiResponse<Task[]>>('/tasks', { params: cleanParams });
    return res.data;
  },

  async getTaskStats() {
    const res = await apiClient.get<ApiResponse<TaskStats>>('/tasks/stats/summary');
    return res.data;
  },

  async getTaskById(id: string) {
    const res = await apiClient.get<ApiResponse<Task>>(`/tasks/${id}`);
    return res.data;
  },

  async createTask(data: {
    title: string;
    description?: string | null;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: string | null;
  }) {
    const res = await apiClient.post<ApiResponse<Task>>('/tasks', data);
    return res.data;
  },

  async updateTask(
    id: string,
    data: {
      title?: string;
      description?: string | null;
      status?: TaskStatus;
      priority?: TaskPriority;
      dueDate?: string | null;
    }
  ) {
    const res = await apiClient.put<ApiResponse<Task>>(`/tasks/${id}`, data);
    return res.data;
  },

  async patchStatus(id: string, status: TaskStatus) {
    const res = await apiClient.patch<ApiResponse<Task>>(`/tasks/${id}/status`, { status });
    return res.data;
  },

  async deleteTask(id: string) {
    const res = await apiClient.delete<ApiResponse>(`/tasks/${id}`);
    return res.data;
  },
};
