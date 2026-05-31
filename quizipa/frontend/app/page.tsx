import Navbar from '@/components/Navbar';
import { Button } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="bg-dark-bg min-h-screen">
      <Navbar />
      
      <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Kuasai Tabel Periodik</span>
            <br />
            dengan Cara Seru!
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Belajar kimia tidak pernah semenyenangkan ini. Jawab kuis, dapatkan feedback pintar dari AI, 
            dan pantau perkembanganmu setiap hari!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/login">
              <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl">
                ▶ Mulai Belajar
              </button>
            </Link>
            <Link href="#features">
              <button className="px-8 py-3 border border-secondary/50 text-secondary hover:bg-secondary/10 font-semibold rounded-lg transition-all duration-200">
                Lihat Materi →
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-16">
            <div className="glass p-6 rounded-xl">
              <p className="text-3xl font-bold text-primary">118</p>
              <p className="text-gray-400 text-sm">Unsur Kimia</p>
            </div>
            <div className="glass p-6 rounded-xl">
              <p className="text-3xl font-bold text-secondary">10</p>
              <p className="text-gray-400 text-sm">Kategori Kuis</p>
            </div>
            <div className="glass p-6 rounded-xl">
              <p className="text-3xl font-bold text-success">AI</p>
              <p className="text-gray-400 text-sm">Analisis Sentimen</p>
            </div>
          </div>

          {/* Periodic table mini */}
          <div className="glass p-8 rounded-2xl">
            <div className="grid grid-cols-6 gap-2 mb-8">
              {['H', 'He', 'Li', 'Be', 'Na', 'Mg', 'Fe', 'Cu', 'Au', 'Ag', 'Cl', 'Ar'].map((el) => (
                <div
                  key={el}
                  className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center font-bold text-sm hover:scale-110 transition-transform cursor-pointer"
                >
                  {el}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="gradient-text">Fitur Unggulan</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-2xl hover:border-primary/50 transition-all duration-300 group">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-3">Kuis per Kategori</h3>
              <p className="text-gray-400">
                10 soal pilihan ganda per kategori unsur dengan tingkat kesulitan bervariasi
              </p>
            </div>

            <div className="glass p-8 rounded-2xl hover:border-secondary/50 transition-all duration-300 group">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-3">AI Feedback</h3>
              <p className="text-gray-400">
                Analisis sentimen komentar dengan BERT + Lexicon untuk insight pembelajaran yang mendalam
              </p>
            </div>

            <div className="glass p-8 rounded-2xl hover:border-success/50 transition-all duration-300 group">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3">Grafik Progress</h3>
              <p className="text-gray-400">
                Pantau pencapaian & sentimen siswa secara real-time dengan dashboard interaktif
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-border py-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-400">
          <p>© 2024 QUIZIPA — Platform Edukasi IPA Berbasis AI</p>
        </div>
      </footer>
    </main>
  );
}
