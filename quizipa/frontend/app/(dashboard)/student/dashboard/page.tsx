'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import DashboardLayout from '@/components/DashboardLayout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BookOpen, Target, Trophy, Zap, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Mock data
const studentStats = {
  totalPoints: 2450,
  quizzesCompleted: 24,
  categoriesMastered: 6,
  classRanking: '#3',
  userName: 'Ahmad Rizky',
  userAvatar: undefined,
};

const categoryProgress = [
  { name: 'Alkali Metals', value: 90, completed: true },
  { name: 'Alkaline Earth Metals', value: 75, completed: true },
  { name: 'Transition Metals', value: 60, completed: false },
  { name: 'Noble Gases', value: 85, completed: true },
  { name: 'Metalloids', value: 40, completed: false },
  { name: 'Reactive Non-Metals', value: 55, completed: false },
];

const weeklyActivity = [
  { day: 'Sen', quizzes: 2, points: 180 },
  { day: 'Sel', quizzes: 3, points: 270 },
  { day: 'Rab', quizzes: 1, points: 95 },
  { day: 'Kam', quizzes: 2, points: 190 },
  { day: 'Jum', quizzes: 4, points: 380 },
  { day: 'Sab', quizzes: 2, points: 160 },
  { day: 'Min', quizzes: 1, points: 85 },
];

const recentActivities = [
  { id: 1, type: 'quiz_completed', category: 'Noble Gases', score: 90, time: '2 jam lalu' },
  { id: 2, type: 'quiz_completed', category: 'Alkali Metals', score: 75, time: 'Kemarin' },
  { id: 3, type: 'material_read', category: 'Transition', action: 'Selesai', time: '2 hari lalu' },
  { id: 4, type: 'quiz_completed', category: 'Metalloids', score: 65, time: '3 hari lalu' },
  { id: 5, type: 'quiz_completed', category: 'Noble Gases', score: 85, time: '4 hari lalu' },
];

const COLORS = ['#6C63FF', '#00D4FF', '#FF6B6B', '#FFD166', '#06D6A0'];

const navItems = [
  { label: 'Dashboard', href: '/student/dashboard', icon: <BookOpen size={20} /> },
  { label: 'Materi', href: '/student/materials', icon: <Zap size={20} /> },
  { label: 'Kuis', href: '/student/quiz', icon: <Target size={20} /> },
  { label: 'Hasil', href: '/student/results', icon: <Award size={20} /> },
  { label: 'Feedback', href: '/student/feedback', icon: <TrendingUp size={20} /> },
];

export default function StudentDashboard() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!token || !user) {
      router.push('/login');
    }
    setIsLoading(false);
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

  const progressData = [
    { name: 'Alkali Metals', percentage: 90 },
    { name: 'Alkaline Earth', percentage: 75 },
    { name: 'Transition', percentage: 60 },
    { name: 'Noble Gases', percentage: 85 },
    { name: 'Metalloids', percentage: 40 },
    { name: 'Reactive Non-Metals', percentage: 55 },
  ];

  const chartData = [
    { name: 'Alkali Metals', score: 90 },
    { name: 'Alkaline Earth', score: 75 },
    { name: 'Transition Metals', score: 60 },
    { name: 'Noble Gases', score: 85 },
    { name: 'Metalloids', score: 40 },
  ];

  const recentActivities = [
    { id: '1', type: 'quiz', description: 'Selesai kuis Noble Gases', timestamp: '2 jam lalu', score: '90/100' },
    { id: '2', type: 'quiz', description: 'Kuis Alkali Metals', timestamp: 'Kemarin', score: '75/100' },
    { id: '3', type: 'study', description: 'Baca Materi Transition', timestamp: '2 hari lalu', score: 'Selesai' },
    { id: '4', type: 'quiz', description: 'Kuis Metalloids', timestamp: '3 hari lalu', score: '65/100' },
  ];

  return (
    <main className="bg-dark-bg min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
        {/* Welcome Section */}
        <div className="glass p-8 rounded-2xl mb-8 border border-primary/20">
          <h1 className="text-4xl font-bold mb-2">
            Halo, <span className="gradient-text">{user.name}!</span>
          </h1>
          <p className="text-gray-400">
            Kamu sudah selesai 6/10 kategori • Semangat terus!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="border border-warning/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Poin</p>
                <p className="text-3xl font-bold text-warning">2,450</p>
              </div>
              <Zap className="text-warning" size={24} />
            </div>
          </Card>

          <Card className="border border-secondary/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Quiz Selesai</p>
                <p className="text-3xl font-bold text-secondary">24</p>
              </div>
              <BarChartIcon className="text-secondary" size={24} />
            </div>
          </Card>

          <Card className="border border-success/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Kategori Dikuasai</p>
                <p className="text-3xl font-bold text-success">6/11</p>
              </div>
              <Award className="text-success" size={24} />
            </div>
          </Card>

          <Card className="border border-danger/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Ranking Kelas</p>
                <p className="text-3xl font-bold text-danger">#3</p>
              </div>
              <TrendingUp className="text-danger" size={24} />
            </div>
          </Card>
        </div>

        {/* Progress and Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Progress Section */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <h2 className="text-2xl font-bold">Progres Kategori Tabel Periodik</h2>
            </CardHeader>
            <CardBody className="space-y-6">
              {progressData.map((item) => (
                <ProgressBar
                  key={item.name}
                  value={item.percentage}
                  label={item.name}
                  variant={item.percentage >= 80 ? 'success' : item.percentage >= 60 ? 'warning' : 'danger'}
                />
              ))}
            </CardBody>
          </Card>

          {/* Activity Section */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold">Aktivitas Terbaru</h2>
            </CardHeader>
            <CardBody className="space-y-3">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="pb-3 border-b border-dark-border last:border-0 last:pb-0"
                >
                  <p className="text-sm font-medium text-white">{activity.description}</p>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-500">{activity.timestamp}</p>
                    <span className="text-xs font-semibold text-primary">{activity.score}</span>
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-bold">Rata-rata Nilai per Kategori</h2>
          </CardHeader>
          <CardBody>
            <BarChartComponent data={chartData} dataKey="score" xAxisKey="name" />
          </CardBody>
        </Card>

        {/* CTA Button */}
        <div className="mt-12 flex justify-center">
          <Button variant="primary" size="lg" onClick={() => router.push('/quiz')}>
            Mulai Kuis Baru →
          </Button>
        </div>
      </div>
    </main>
  );
}
