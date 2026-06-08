'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/Button';

export default function StudentResultPage() {
  const params = useParams();
  const router = useRouter();
  const resultId = params.id as string;

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Feedback states
  const [emotionEmoji, setEmotionEmoji] = useState('😊');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackError, setFeedbackError] = useState('');

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await apiClient.get(`/quiz/results/${resultId}`);
        setResult(res.data);
      } catch (err: any) {
        setError(err.response?.data?.detail || 'Gagal mengambil hasil quiz');
      } finally {
        setLoading(false);
      }
    };

    if (resultId) fetchResult();
  }, [resultId]);

  const handleSubmitFeedback = async () => {
    if (!result) return;

    setFeedbackLoading(true);
    setFeedbackMessage('');
    setFeedbackError('');

    try {
      await apiClient.post('/feedback', {
        quiz_id: result.quiz_id,
        quiz_result_id: result.id,
        comment,
        rating,
        emotion_emoji: emotionEmoji,
      });

      setFeedbackMessage('Feedback berhasil dikirim. Terima kasih!');
      setComment('');
      setRating(5);
      setEmotionEmoji('😊');
    } catch (err: any) {
      const detail = err.response?.data?.detail;

      const errorMsg = Array.isArray(detail)
        ? detail.map((e: any) => e.msg || JSON.stringify(e)).join(', ')
        : typeof detail === 'string'
          ? detail
          : 'Gagal mengirim feedback';

      setFeedbackError(errorMsg);
    } finally {
      setFeedbackLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="bg-dark-bg min-h-screen flex items-center justify-center">
        <p className="text-white">Loading hasil...</p>
      </main>
    );
  }

  if (error || !result) {
    return (
      <main className="bg-dark-bg min-h-screen flex flex-col items-center justify-center">
        <p className="text-danger mb-4">{error || 'Result not found'}</p>
        <Button variant="ghost" onClick={() => router.push('/quiz')}>
          Kembali
        </Button>
      </main>
    );
  }

  const wrongAnswers = result.total_questions - result.correct_answers;

  return (
    <main className="bg-dark-bg min-h-screen pb-20">
      <Navbar />

      <div className="pt-24 max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-bold gradient-text mb-8 text-center">
          Hasil Kuis Selesai!
        </h1>

        {/* Result Card */}
        <div className="glass p-10 rounded-2xl border border-primary/20 text-center">
          <div className="text-6xl mb-4">🏆</div>

          <p className="text-6xl font-bold text-white mb-4">
            {result.score}/100
          </p>

          <p className="text-gray-400 mb-8">
            {result.score >= 80
              ? 'Kerja bagus! Terus tingkatkan prestasimu.'
              : result.score >= 60
                ? 'Lumayan! Terus belajar agar makin paham.'
                : 'Tetap semangat! Coba pelajari materinya lagi ya.'}
          </p>

          <div className="border-t border-dark-border pt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-gray-400 mb-2">Benar</p>
              <p className="text-2xl font-bold text-success">
                {result.correct_answers}
              </p>
            </div>

            <div>
              <p className="text-gray-400 mb-2">Salah</p>
              <p className="text-2xl font-bold text-danger">
                {wrongAnswers}
              </p>
            </div>

            <div>
              <p className="text-gray-400 mb-2">Waktu</p>
              <p className="text-2xl font-bold text-secondary">
                {Math.floor(result.time_spent / 60)}m {result.time_spent % 60}s
              </p>
            </div>

            <div>
              <p className="text-gray-400 mb-2">Total Soal</p>
              <p className="text-2xl font-bold text-white">
                {result.total_questions}
              </p>
            </div>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="glass p-8 rounded-2xl border border-primary/20 mt-8 text-left">
          <h2 className="text-2xl font-bold mb-2 text-white">
            Berikan Feedback
          </h2>

          <p className="text-gray-400 mb-6">
            Bantu kami meningkatkan kualitas kuis ini. AI akan menganalisis sentimenmu.
          </p>

          <div className="mb-6">
            <p className="font-semibold mb-3 text-white">
              Perasaanmu mengerjakan kuis ini:
            </p>

            <div className="flex gap-4">
              {['😊', '😐', '😟'].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setEmotionEmoji(emoji)}
                  className={`w-16 h-16 rounded-xl border text-3xl transition ${
                    emotionEmoji === emoji
                      ? 'border-primary bg-primary/20'
                      : 'border-dark-border bg-dark-card hover:border-primary/50'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2 text-white">
              Komentar / Feedback
            </label>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tulis pendapatmu tentang kuis ini..."
              className="w-full min-h-[120px] bg-dark-card border border-dark-border rounded-xl p-4 text-white outline-none focus:border-primary resize-none"
            />
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2 text-white">
              Rating
            </label>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-3xl transition ${
                    rating >= star ? 'text-warning' : 'text-gray-600'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {feedbackMessage && (
            <p className="text-sm text-success mb-4">
              {feedbackMessage}
            </p>
          )}

          {feedbackError && (
            <p className="text-sm text-danger mb-4">
              {feedbackError}
            </p>
          )}

          <Button
            variant="primary"
            onClick={handleSubmitFeedback}
            disabled={!comment || feedbackLoading}
            loading={feedbackLoading}
          >
            Kirim Feedback
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4 justify-center">
          <Button variant="primary" onClick={() => router.push('/quiz')}>
            Kuis Lagi
          </Button>

          <Button variant="ghost" onClick={() => router.push('/student/dashboard')}>
            Dashboard
          </Button>
        </div>
      </div>
    </main>
  );
}