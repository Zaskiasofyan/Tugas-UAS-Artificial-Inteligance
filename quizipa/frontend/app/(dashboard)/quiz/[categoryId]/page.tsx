'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuiz } from '@/hooks/useQuiz';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

export default function QuizDetailPage({ params }: { params: { categoryId: string } }) {
  const router = useRouter();
  const { currentQuiz, questions, fetchQuizByCategory, submitQuiz, loading, error } = useQuiz();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    fetchQuizByCategory(params.categoryId);
  }, [params.categoryId, fetchQuizByCategory]);

  const handleSelectAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    if (!currentQuiz) return;
    setIsSubmitting(true);
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    try {
      const result = await submitQuiz(currentQuiz.id, answers, timeSpent);
      router.push(`/student/results/${result.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-dark-border border-t-primary rounded-full"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center">
        <h2 className="text-xl text-danger mb-4">{error}</h2>
        <Button variant="ghost" onClick={() => router.push('/quiz')}>Kembali</Button>
      </div>
    );
  }

  return (
    <main className="bg-dark-bg min-h-screen pb-20">
      <Navbar />
      <div className="pt-24 max-w-4xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-8">Kuis: {currentQuiz?.name || 'Loading...'}</h1>
        
        {questions.length === 0 ? (
          <p className="text-gray-400">Belum ada soal untuk kuis ini.</p>
        ) : (
          questions.map((q, idx) => (
            <Card key={q.id} className="mb-6">
              <CardBody>
                <h3 className="text-xl mb-4">{idx + 1}. {q.text}</h3>
                <div className="space-y-3">
                  {Array.isArray(q.options) ? q.options.map((option, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectAnswer(q.id, option)}
                      className={`w-full text-left p-4 rounded-lg border transition ${
                        answers[q.id] === option
                          ? 'bg-primary/20 border-primary text-white'
                          : 'bg-dark-card border-dark-border hover:border-primary/50 text-gray-300'
                      }`}
                    >
                      {option}
                    </button>
                  )) : Object.entries(q.options || {}).map(([key, value]) => (
                    <button
                      key={key}
                      onClick={() => handleSelectAnswer(q.id, String(value))}
                      className={`w-full text-left p-4 rounded-lg border transition ${
                        answers[q.id] === String(value)
                          ? 'bg-primary/20 border-primary text-white'
                          : 'bg-dark-card border-dark-border hover:border-primary/50 text-gray-300'
                      }`}
                    >
                      {String(value)}
                    </button>
                  ))}
                </div>
              </CardBody>
            </Card>
          ))
        )}

        <div className="flex justify-between items-center mt-8">
          <Button variant="ghost" onClick={() => router.push('/quiz')}>
            Batal
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSubmit} 
            loading={isSubmitting}
            disabled={questions.length === 0}
          >
            Submit Kuis
          </Button>
        </div>
      </div>
    </main>
  );
}
