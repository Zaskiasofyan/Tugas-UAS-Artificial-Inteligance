'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import { Users, Target, BarChart3, TrendingUp, Award, Zap } from 'lucide-react';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import Navbar from '@/components/Navbar';
import apiClient from '@/lib/api-client';

export default function TeacherDashboard() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (!token || !user) {
      router.push('/login');
      return;
    }
    
    if (user.role !== 'teacher' && user.role !== 'admin') {
      router.push('/student/dashboard');
      return;
    }

    const fetchStats = async () => {
      try {
        const response = await apiClient.get('/dashboard/teacher');
        setStats(response.data);
      } catch (err) {
        console.error('Failed to load teacher stats', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [token, user, router]);

  if (isLoading || !stats) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-dark-border border-t-primary rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-dark-bg min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
        <div className="glass p-8 rounded-2xl mb-8 border border-primary/20">
          <h1 className="text-4xl font-bold mb-2">
            Halo, Guru <span className="gradient-text">{user?.name}!</span>
          </h1>
          <p className="text-gray-400">
            Berikut adalah ringkasan performa siswa hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="border border-warning/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Siswa</p>
                <p className="text-3xl font-bold text-warning">{stats.total_students || 0}</p>
              </div>
              <Users className="text-warning" size={24} />
            </div>
          </Card>

          <Card className="border border-secondary/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Kuis Aktif</p>
                <p className="text-3xl font-bold text-secondary">{stats.active_quizzes || 0}</p>
              </div>
              <Target className="text-secondary" size={24} />
            </div>
          </Card>

          <Card className="border border-success/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Rata-rata Nilai</p>
                <p className="text-3xl font-bold text-success">{stats.average_score?.toFixed(1) || 0}</p>
              </div>
              <Award className="text-success" size={24} />
            </div>
          </Card>

          <Card className="border border-primary/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Feedback Siswa</p>
                <p className="text-3xl font-bold text-primary">{stats.recent_feedbacks?.length || 0}</p>
              </div>
              <BarChart3 className="text-primary" size={24} />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold">Feedback Terbaru</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              {stats.recent_feedbacks?.length > 0 ? stats.recent_feedbacks.map((fb: any) => (
                <div key={fb.id} className="p-4 bg-dark-card rounded-lg border border-dark-border">
                  <p className="text-white mb-2">{fb.comment}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Sentimen: {fb.sentiment || 'N/A'}</span>
                    <span className="text-primary">Rating: {fb.rating}/5</span>
                  </div>
                </div>
              )) : (
                <p className="text-gray-400">Belum ada feedback dari siswa.</p>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </main>
  );
}
