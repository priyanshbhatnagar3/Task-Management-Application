import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach JWT token from localStorage
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('taskflow_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401 unauthenticated and format error messages
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; errors?: Array<{ field?: string; message: string }> }>) => {
    if (error.response) {
      // If 401 Unauthorized, clear stale token and dispatch auth event
      if (error.response.status === 401) {
        localStorage.removeItem('taskflow_token');
        localStorage.removeItem('taskflow_user');
        window.dispatchEvent(new Event('taskflow_auth_expired'));
      }

      const serverMessage =
        error.response.data?.message ||
        (error.response.data?.errors && error.response.data.errors.length > 0
          ? error.response.data.errors[0].message
          : 'An error occurred with your request');

      return Promise.reject(new Error(serverMessage));
    } else if (error.request) {
      return Promise.reject(new Error('Network error. Unable to communicate with the server.'));
    }

    return Promise.reject(error);
  }
);

export default apiClient;
