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

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  
  setUser: (user) => {
    set({ user });
    if (typeof window !== 'undefined') {
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
    }
  },
  
  setToken: (token) => {
    set({ token });
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('auth_token', token);
      } else {
        localStorage.removeItem('auth_token');
      }
    }
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  logout: () => {
    set({ user: null, token: null });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
      localStorage.removeItem('auth_token');
    }
  },
}));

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
