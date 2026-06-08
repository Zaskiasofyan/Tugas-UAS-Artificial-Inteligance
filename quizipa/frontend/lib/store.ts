import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatar?: string;
  createdAt: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

import { persist } from 'zustand/middleware';

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,
      
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      setLoading: (loading) => set({ isLoading: loading }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'auth-storage', // name of the item in the storage (must be unique)
      partialize: (state) => ({ user: state.user, token: state.token }), // only persist user and token
    }
  )
);

interface QuizStore {
  currentQuiz: any | null;
  questions: any[];
  currentQuestionIndex: number;
  answers: Record<number, string>;
  score: number;
  
  setCurrentQuiz: (quiz: any) => void;
  setQuestions: (questions: any[]) => void;
  setCurrentQuestionIndex: (index: number) => void;
  selectAnswer: (questionIndex: number, answer: string) => void;
  setScore: (score: number) => void;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizStore>((set) => ({
  currentQuiz: null,
  questions: [],
  currentQuestionIndex: 0,
  answers: {},
  score: 0,
  
  setCurrentQuiz: (quiz) => set({ currentQuiz: quiz }),
  setQuestions: (questions) => set({ questions }),
  setCurrentQuestionIndex: (index) => set({ currentQuestionIndex: index }),
  selectAnswer: (questionIndex, answer) => set((state) => ({
    answers: { ...state.answers, [questionIndex]: answer },
  })),
  setScore: (score) => set({ score }),
  resetQuiz: () => set({
    currentQuiz: null,
    questions: [],
    currentQuestionIndex: 0,
    answers: {},
    score: 0,
  }),
}));
