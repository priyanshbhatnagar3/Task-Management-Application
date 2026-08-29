import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User } from '../types/index.js';
import { authApi } from '../api/auth.js';
import { useToast } from './ToastContext.js';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, confirmPassword?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const cached = localStorage.getItem('taskflow_user');
    return cached ? JSON.parse(cached) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('taskflow_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { error: toastError, success: toastSuccess } = useToast();

  // Load and verify current user session
  const verifyAuth = useCallback(async () => {
    const savedToken = localStorage.getItem('taskflow_token');
    if (!savedToken) {
      setUser(null);
      setToken(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await authApi.getMe();
      if (res.data?.user) {
        setUser(res.data.user);
        localStorage.setItem('taskflow_user', JSON.stringify(res.data.user));
      }
    } catch {
      // Stale or invalid token
      localStorage.removeItem('taskflow_token');
      localStorage.removeItem('taskflow_user');
      setUser(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    verifyAuth();

    // Listen for auth expired events dispatched by API client
    const handleAuthExpired = () => {
      setUser(null);
      setToken(null);
      toastError('Your session has expired. Please log in again.');
    };

    window.addEventListener('taskflow_auth_expired', handleAuthExpired);
    return () => {
      window.removeEventListener('taskflow_auth_expired', handleAuthExpired);
    };
  }, [verifyAuth, toastError]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await authApi.login({ email, password });
      if (res.data) {
        const { user: authUser, token: authToken } = res.data;
        setUser(authUser);
        setToken(authToken);
        localStorage.setItem('taskflow_token', authToken);
        localStorage.setItem('taskflow_user', JSON.stringify(authUser));
        toastSuccess(`Welcome back, ${authUser.name}!`);
      }
    } catch (err: any) {
      const msg = err.message || 'Login failed. Please check your credentials.';
      toastError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, confirmPassword?: string) => {
    setIsLoading(true);
    try {
      const res = await authApi.register({ name, email, password, confirmPassword });
      if (res.data) {
        const { user: authUser, token: authToken } = res.data;
        setUser(authUser);
        setToken(authToken);
        localStorage.setItem('taskflow_token', authToken);
        localStorage.setItem('taskflow_user', JSON.stringify(authUser));
        toastSuccess('Account created successfully! Welcome to TaskFlow.');
      }
    } catch (err: any) {
      const msg = err.message || 'Registration failed.';
      toastError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      localStorage.removeItem('taskflow_token');
      localStorage.removeItem('taskflow_user');
      setUser(null);
      setToken(null);
      toastSuccess('You have been logged out.');
    }
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('taskflow_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
