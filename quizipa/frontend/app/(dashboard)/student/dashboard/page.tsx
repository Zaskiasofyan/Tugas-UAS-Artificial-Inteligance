'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import { Zap, TrendingUp, Award, BarChart3 } from 'lucide-react';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { BarChartComponent } from '@/components/Charts';
import Navbar from '@/components/Navbar';

export default function StudentDashboard() {
  const router = useRouter();
  const { user, token } = useAuthStore();

  const [isLoading, setIsLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [dashboardError, setDashboardError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      if (!token || !user) {
        router.push('/login');
        return;
      }

      try {
        const res = await fetch(
          'http://localhost:8000/api/quiz/student/dashboard-summary',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.detail || data.message || 'Gagal mengambil dashboard');
        }

        setDashboardData(data);
      } catch (err: any) {
        console.error('Failed to fetch dashboard:', err);
        setDashboardError(err.message || 'Gagal mengambil dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, [token, user, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-dark-border border-t-primary rounded-full"></div>
        </div>
      </div>
    );
  }

  if (dashboardError) {
    return (
      <main className="bg-dark-bg min-h-screen">
        <Navbar />
        <div className="pt-24 max-w-4xl mx-auto px-6 text-center">
          <p className="text-danger mb-4">{dashboardError}</p>
          <Button variant="primary" onClick={() => router.push('/quiz')}>
            Mulai Kuis
          </Button>
        </div>
      </main>
    );
  }

  const progressData = dashboardData?.progress_by_category || [];

  const chartData = progressData.map((item: any) => ({
    name: item.name,
    score: item.percentage,
  }));

  const recentActivities = dashboardData?.recent_activities || [];

  const totalPoints = dashboardData?.total_points || 0;
  const quizCompleted = dashboardData?.quiz_completed || 0;
  const categoriesMastered = dashboardData?.categories_mastered || 0;
  const totalCategories = dashboardData?.total_categories || 11;
  const ranking = dashboardData?.ranking || '-';

  return (
    <main className="bg-dark-bg min-h-screen">
      <Navbar />

      <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
        {/* Welcome Section */}
        <div className="glass p-8 rounded-2xl mb-8 border border-primary/20">
          <h1 className="text-4xl font-bold mb-2">
            Halo, <span className="gradient-text">{user?.name}!</span>
          </h1>

          <p className="text-gray-400">
            Kamu sudah selesai {quizCompleted}/{totalCategories} kuis • Semangat terus!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="border border-warning/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Poin</p>
                <p className="text-3xl font-bold text-warning">
                  {totalPoints.toLocaleString('id-ID')}
                </p>
              </div>
              <Zap className="text-warning" size={24} />
            </div>
          </Card>

          <Card className="border border-secondary/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Quiz Selesai</p>
                <p className="text-3xl font-bold text-secondary">
                  {quizCompleted}
                </p>
              </div>
              <BarChart3 className="text-secondary" size={24} />
            </div>
          </Card>

          <Card className="border border-success/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Kategori Dikuasai</p>
                <p className="text-3xl font-bold text-success">
                  {categoriesMastered}/{totalCategories}
                </p>
              </div>
              <Award className="text-success" size={24} />
            </div>
          </Card>

          <Card className="border border-danger/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Ranking Kelas</p>
                <p className="text-3xl font-bold text-danger">
                  #{ranking}
                </p>
              </div>
              <TrendingUp className="text-danger" size={24} />
            </div>
          </Card>
        </div>

        {/* Progress and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Progress Section */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <h2 className="text-2xl font-bold">
                Progres Kategori Tabel Periodik
              </h2>
            </CardHeader>

            <CardBody className="space-y-6">
              {progressData.length === 0 ? (
                <p className="text-gray-400 text-sm">
                  Belum ada progress. Mulai kerjakan kuis dulu ya.
                </p>
              ) : (
                progressData.map((item: any) => (
                  <ProgressBar
                    key={item.name}
                    value={item.percentage}
                    label={item.name}
                    variant={
                      item.percentage >= 80
                        ? 'success'
                        : item.percentage >= 60
                          ? 'warning'
                          : 'danger'
                    }
                  />
                ))
              )}
            </CardBody>
          </Card>

          {/* Activity Section */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold">Aktivitas Terbaru</h2>
            </CardHeader>

            <CardBody className="space-y-3">
              {recentActivities.length === 0 ? (
                <p className="text-gray-400 text-sm">
                  Belum ada aktivitas kuis.
                </p>
              ) : (
                recentActivities.map((activity: any) => (
                  <div
                    key={activity.id}
                    className="pb-3 border-b border-dark-border last:border-0 last:pb-0"
                  >
                    <p className="text-sm font-medium text-white">
                      {activity.description}
                    </p>

                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs text-gray-500">
                        {activity.timestamp
                          ? new Date(activity.timestamp).toLocaleString('id-ID')
                          : '-'}
                      </p>

                      <span className="text-xs font-semibold text-primary">
                        {activity.score}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </CardBody>
          </Card>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-bold">
              Rata-rata Nilai per Kategori
            </h2>
          </CardHeader>

          <CardBody>
            {chartData.length === 0 ? (
              <p className="text-gray-400 text-sm">
                Belum ada data nilai untuk ditampilkan.
              </p>
            ) : (
              <BarChartComponent
                data={chartData}
                dataKey="score"
                xAxisKey="name"
                type="bar"
              />
            )}
          </CardBody>
        </Card>

        {/* CTA Button */}
        <div className="mt-12 flex justify-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => router.push('/quiz')}
          >
            Mulai Kuis Baru →
          </Button>
        </div>
      </div>
    </main>
  );
}