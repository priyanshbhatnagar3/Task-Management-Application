import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { FilterParams, Task, TaskPriority, TaskStats, TaskStatus } from '../types/index.js';
import { tasksApi } from '../api/tasks.js';
import { useToast } from './ToastContext.js';
import { useAuth } from './AuthContext.js';

interface TaskContextType {
  tasks: Task[];
  stats: TaskStats | null;
  filters: FilterParams;
  isLoading: boolean;
  isStatsLoading: boolean;
  fetchTasks: () => Promise<void>;
  fetchStats: () => Promise<void>;
  createTask: (data: {
    title: string;
    description?: string | null;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: string | null;
  }) => Promise<Task>;
  updateTask: (
    id: string,
    data: {
      title?: string;
      description?: string | null;
      status?: TaskStatus;
      priority?: TaskPriority;
      dueDate?: string | null;
    }
  ) => Promise<Task>;
  patchStatus: (id: string, status: TaskStatus) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  setFilter: (key: keyof FilterParams, value: any) => void;
  setFilters: React.Dispatch<React.SetStateAction<FilterParams>>;
  resetFilters: () => void;
}

const defaultFilters: FilterParams = {
  status: 'ALL',
  priority: 'ALL',
  search: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { success: toastSuccess, error: toastError } = useToast();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [filters, setFilters] = useState<FilterParams>(defaultFilters);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isStatsLoading, setIsStatsLoading] = useState<boolean>(false);

  const fetchTasks = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    try {
      const res = await tasksApi.getTasks(filters);
      if (res.data) {
        setTasks(res.data);
      }
    } catch (err: any) {
      toastError(err.message || 'Failed to fetch tasks');
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, filters, toastError]);

  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsStatsLoading(true);
    try {
      const res = await tasksApi.getTaskStats();
      if (res.data) {
        setStats(res.data);
      }
    } catch {
      // Ignore background stats load failure
    } finally {
      setIsStatsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
      fetchStats();
    } else {
      setTasks([]);
      setStats(null);
    }
  }, [isAuthenticated, fetchTasks, fetchStats]);

  const createTask = async (data: {
    title: string;
    description?: string | null;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: string | null;
  }) => {
    try {
      const res = await tasksApi.createTask(data);
      if (res.data) {
        toastSuccess('Task created successfully!');
        await fetchTasks();
        await fetchStats();
        return res.data;
      }
      throw new Error('No task returned');
    } catch (err: any) {
      toastError(err.message || 'Failed to create task');
      throw err;
    }
  };

  const updateTask = async (
    id: string,
    data: {
      title?: string;
      description?: string | null;
      status?: TaskStatus;
      priority?: TaskPriority;
      dueDate?: string | null;
    }
  ) => {
    try {
      const res = await tasksApi.updateTask(id, data);
      if (res.data) {
        toastSuccess('Task updated successfully!');
        await fetchTasks();
        await fetchStats();
        return res.data;
      }
      throw new Error('No task returned');
    } catch (err: any) {
      toastError(err.message || 'Failed to update task');
      throw err;
    }
  };

  const patchStatus = async (id: string, status: TaskStatus) => {
    // Optimistic update
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t))
    );

    try {
      await tasksApi.patchStatus(id, status);
      await fetchStats();
      const statusName = status === 'COMPLETED' ? 'Completed' : status === 'IN_PROGRESS' ? 'In Progress' : 'To Do';
      toastSuccess(`Task marked as ${statusName}`);
    } catch (err: any) {
      toastError(err.message || 'Failed to update status');
      await fetchTasks(); // Revert on failure
      throw err;
    }
  };

  const deleteTask = async (id: string) => {
    // Optimistic update
    const previousTasks = [...tasks];
    setTasks((prev) => prev.filter((t) => t.id !== id));

    try {
      await tasksApi.deleteTask(id);
      toastSuccess('Task deleted successfully');
      await fetchStats();
    } catch (err: any) {
      setTasks(previousTasks);
      toastError(err.message || 'Failed to delete task');
      throw err;
    }
  };

  const setFilter = (key: keyof FilterParams, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        filters,
        isLoading,
        isStatsLoading,
        fetchTasks,
        fetchStats,
        createTask,
        updateTask,
        patchStatus,
        deleteTask,
        setFilter,
        setFilters,
        resetFilters,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export function useTasks(): TaskContextType {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
