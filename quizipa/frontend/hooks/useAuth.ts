'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import apiClient from '@/lib/api-client';
import { User, AuthResponse } from '@/lib/types';

interface UseAuthReturn {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: 'student' | 'teacher') => Promise<void>;
  register: (name: string, email: string, password: string, role: 'student' | 'teacher') => Promise<void>;
  logout: () => void;
  error: string | null;
}

export function useAuth(): UseAuthReturn {
  const router = useRouter();
  const { user, token, setUser, setToken, setLoading } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(
    async (email: string, password: string, role: 'student' | 'teacher') => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await apiClient.post<AuthResponse>('/auth/login', {
          email,
          password,
          role,
        });

        const { access_token, user: userData } = response.data;
        setToken(access_token);
        setUser(userData);

        const redirectPath = userData.role === 'student' ? '/student/dashboard' : '/teacher/dashboard';
        router.push(redirectPath);
      } catch (err: any) {
        const errorMsg = err.response?.data?.detail || 'Login failed. Please try again.';
        setError(errorMsg);
        throw new Error(errorMsg);
      } finally {
        setIsLoading(false);
      }
    },
    [setToken, setUser, router]
  );

  const register = useCallback(
    async (name: string, email: string, password: string, role: 'student' | 'teacher') => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await apiClient.post<AuthResponse>('/auth/register', {
          name,
          email,
          password,
          role,
        });

        const { access_token, user: userData } = response.data;
        setToken(access_token);
        setUser(userData);

        const redirectPath = userData.role === 'student' ? '/student/dashboard' : '/teacher/dashboard';
        router.push(redirectPath);
      } catch (err: any) {
        const errorMsg = err.response?.data?.detail || 'Registration failed. Please try again.';
        setError(errorMsg);
        throw new Error(errorMsg);
      } finally {
        setIsLoading(false);
      }
    },
    [setToken, setUser, router]
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    router.push('/login');
  }, [setUser, setToken, router]);

  return {
    user,
    token,
    isLoading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    logout,
    error,
  };
}
