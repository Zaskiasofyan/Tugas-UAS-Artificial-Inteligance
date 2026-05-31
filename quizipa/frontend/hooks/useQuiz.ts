'use client';

import { useCallback, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Category, Question, Quiz, QuizResult } from '@/lib/types';

interface UseQuizReturn {
  categories: Category[];
  currentQuiz: Quiz | null;
  questions: Question[];
  loading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
  fetchQuizByCategory: (categoryId: string) => Promise<void>;
  submitQuiz: (quizId: string, answers: Record<string, string>, timeSpent: number) => Promise<QuizResult>;
  getLeaderboard: (categoryId: string, limit?: number) => Promise<any[]>;
}

export function useQuiz(): UseQuizReturn {
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<Category[]>('/quizzes/categories');
      setCategories(response.data);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to fetch categories';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchQuizByCategory = useCallback(async (categoryId: string) => {
    setLoading(true);
    setError(null);
    try {
      const [quizRes, questionsRes] = await Promise.all([
        apiClient.get<Quiz>(`/quizzes/${categoryId}`),
        apiClient.get<Question[]>(`/quizzes/${categoryId}/questions`),
      ]);
      setCurrentQuiz(quizRes.data);
      setQuestions(questionsRes.data);
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to fetch quiz';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  const submitQuiz = useCallback(
    async (quizId: string, answers: Record<string, string>, timeSpent: number): Promise<QuizResult> => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiClient.post<QuizResult>(`/quizzes/${quizId}/submit`, {
          answers,
          timeSpent,
        });
        return response.data;
      } catch (err: any) {
        const errorMsg = err.response?.data?.detail || 'Failed to submit quiz';
        setError(errorMsg);
        throw new Error(errorMsg);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const getLeaderboard = useCallback(async (categoryId: string, limit: number = 10): Promise<any[]> => {
    try {
      const response = await apiClient.get(`/quizzes/${categoryId}/leaderboard`, {
        params: { limit },
      });
      return response.data;
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || 'Failed to fetch leaderboard';
      setError(errorMsg);
      return [];
    }
  }, []);

  return {
    categories,
    currentQuiz,
    questions,
    loading,
    error,
    fetchCategories,
    fetchQuizByCategory,
    submitQuiz,
    getLeaderboard,
  };
}
