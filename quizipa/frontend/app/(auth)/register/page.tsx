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

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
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
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    return newErrors;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      const response = await apiClient.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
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
      setApiError(error.response?.data?.detail || 'Registration failed. Please try again.');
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
          <h2 className="text-2xl font-bold mb-2">Buat Akun Baru</h2>
          <p className="text-gray-400">Daftar untuk mulai belajar chemistry</p>
        </CardHeader>

        <CardBody>
          <form onSubmit={handleRegister} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-3">
                Daftar sebagai:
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

            {/* Name Input */}
            <Input
              type="text"
              name="name"
              label="Nama Lengkap"
              placeholder="Ahmad Rizky"
              value={formData.name}
              onChange={handleInputChange}
              error={errors.name}
              icon={<User size={18} />}
            />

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

            {/* Confirm Password Input */}
            <Input
              type="password"
              name="confirmPassword"
              label="Konfirmasi Password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              error={errors.confirmPassword}
              icon={<Lock size={18} />}
            />

            {/* API Error */}
            {apiError && (
              <div className="bg-danger/20 border border-danger/50 text-danger p-3 rounded-lg text-sm">
                {apiError}
              </div>
            )}

            {/* Register Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
            >
              Daftar →
            </Button>
          </form>

          {/* Login Link */}
          <p className="mt-6 text-center text-gray-400">
            Sudah punya akun?{' '}
            <Link href="/login" className="text-primary hover:text-primary/80 font-medium">
              Masuk di sini
            </Link>
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
