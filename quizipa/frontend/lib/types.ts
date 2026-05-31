export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
  token_type: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  role: 'student' | 'teacher';
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'teacher';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon?: string;
  elementCount: number;
}

export interface Question {
  id: string;
  categoryId: string;
  text: string;
  options: string[];
  correctAnswer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation?: string;
  createdAt: string;
}

export interface Quiz {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  totalQuestions: number;
  timeLimit: number;
  passingScore: number;
  createdAt: string;
}

export interface QuizResult {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  timeSpent: number;
  sentiment?: string;
  sentimentScore?: number;
  completedAt: string;
}

export interface Feedback {
  id: string;
  userId: string;
  quizId: string;
  comment: string;
  emoji: string;
  rating: number;
  sentiment: string;
  sentimentScore: number;
  emotionBreakdown: Record<string, number>;
  createdAt: string;
}

export interface StudentDashboard {
  totalPoints: number;
  quizCompleted: number;
  categoriesMastered: number;
  ranking: number;
  progressByCategory: Array<{
    categoryName: string;
    percentage: number;
  }>;
  recentActivities: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: string;
  }>;
}

export interface TeacherDashboard {
  totalStudents: number;
  activeQuizzes: number;
  averageScore: number;
  sentimentPositive: number;
  sentimentNegative: number;
  recentFeedbacks: Feedback[];
  scoreByCategory: Array<{
    categoryName: string;
    averageScore: number;
  }>;
}

export interface SentimentAnalysis {
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
  emotionBreakdown: {
    happy: number;
    sad: number;
    confused: number;
    frustrated: number;
    neutral: number;
  };
  keywords: string[];
  recommendation: string;
}
