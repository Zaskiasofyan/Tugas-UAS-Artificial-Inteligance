'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Mail, Lock, User } from 'lucide-react';
import apiClient from '@/lib/api-client';
import { useAuthStore } from '@/lib/store';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  
  const { setUser, setToken } = useAuthStore();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      const response = await apiClient.post('/auth/login', {
        ...formData,
        role,
      });

      const { access_token, user } = response.data;
      setToken(access_token);
      setUser(user);
      localStorage.setItem('auth_token', access_token);

      if (user.role === 'student') {
        router.push('/student/dashboard');
      } else {
        router.push('/teacher/dashboard');
      }
    } catch (error: any) {
      setApiError(error.response?.data?.detail || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md animate-fade-in">
      <Card className="border border-primary/20">
        <CardHeader>
          <Link href="/" className="text-3xl font-bold gradient-text mb-2 inline-block">
            QUIZIPA
          </Link>
          <h2 className="text-2xl font-bold mb-2">Selamat Datang Kembali!</h2>
          <p className="text-gray-400">Masuk ke akun QUIZIPA kamu</p>
        </CardHeader>

        <CardBody>
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-3">
                Login sebagai:
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                    role === 'student'
                      ? 'bg-primary text-white'
                      : 'border border-dark-border text-gray-400 hover:border-primary'
                  }`}
                >
                  Siswa
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                    role === 'teacher'
                      ? 'bg-primary text-white'
                      : 'border border-dark-border text-gray-400 hover:border-primary'
                  }`}
                >
                  Guru
                </button>
              </div>
            </div>

            {/* Email Input */}
            <Input
              type="email"
              name="email"
              label="Email"
              placeholder="email@sekolah.ac.id"
              value={formData.email}
              onChange={handleInputChange}
              error={errors.email}
              icon={<Mail size={18} />}
            />

            {/* Password Input */}
            <Input
              type="password"
              name="password"
              label="Password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              icon={<Lock size={18} />}
            />

            {/* API Error */}
            {apiError && (
              <div className="bg-danger/20 border border-danger/50 text-danger p-3 rounded-lg text-sm">
                {apiError}
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span className="text-sm text-gray-400">Ingat saya</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-secondary hover:text-secondary/80">
                Lupa Password?
              </Link>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
            >
              Masuk →
            </Button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dark-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-dark-card text-gray-400">Atau masuk dengan</span>
              </div>
            </div>

            {/* Google Login */}
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="w-full"
            >
              🔐 Masuk dengan Google
            </Button>
          </form>

          {/* Register Link */}
          <p className="mt-6 text-center text-gray-400">
            Belum punya akun?{' '}
            <Link href="/register" className="text-primary hover:text-primary/80 font-medium">
              Daftar sekarang
            </Link>
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
