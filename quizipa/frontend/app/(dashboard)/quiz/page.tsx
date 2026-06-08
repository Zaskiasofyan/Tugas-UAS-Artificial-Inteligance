'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import Navbar from '@/components/Navbar';
import Badge from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/Input';

export default function QuizCategoriesPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [search, setSearch] = React.useState('');

const categories = [
  { id: 'cat-001', name: 'Alkali Metals', elements: 'Li, Na, K, Rb, Cs, Fr', completed: true, score: 90 },
  { id: 'cat-002', name: 'Alkaline Earth Metals', elements: 'Be, Mg, Ca, Sr, Ba, Ra', completed: false },
  { id: 'cat-003', name: 'Transition Metals', elements: 'Sc–Zn, Y–Cd, La–Hg...', completed: false },
  { id: 'cat-011', name: 'Post-Transition Metals', elements: 'Al, Ga, In, Sn, Tl, Pb...', completed: false },
  { id: 'cat-009', name: 'Metalloids', elements: 'B, Si, Ge, As, Sb, Te, At', completed: false },
  { id: 'cat-005', name: 'Reactive Non-Metals', elements: 'H, C, N, O, P, S, Se...', completed: false },
  { id: 'cat-004', name: 'Noble Gases', elements: 'He, Ne, Ar, Kr, Xe, Rn, Og', completed: true, score: 90 },
  { id: 'cat-007', name: 'Lanthanides', elements: 'Ce–Lu (57–71)', completed: false },
  { id: 'cat-008', name: 'Actinides', elements: 'Th–Lr (90–103)', completed: false },
  { id: 'cat-012', name: 'Unknown Properties', elements: 'Rf, Db, Sg, Bh... (104+)', completed: false },
];

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="bg-dark-bg min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Pilih Kategori Tabel Periodik</h1>
          <p className="text-gray-400">Pilih kategori unsur untuk mengikuti kuis</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <Input
              placeholder="Cari kategori atau topik..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search size={18} />}
            />
          </div>
          <Button variant="primary" icon={<Filter size={18} />}>
            Filter Kategori
          </Button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Card
              key={category.id}
              className="hover:border-primary/50 transition-all duration-300 cursor-pointer"
              onClick={() => router.push(`/quiz/${category.id}`)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-bold flex-1">{category.name}</h3>
                  {category.completed && (
                    <Badge variant="success" size="sm">
                      ✓ Selesai
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-400 mt-2">{category.elements}</p>
              </CardHeader>

              <CardBody className="mt-4">
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    router.push(`/quiz/${category.id}`);
                  }}
                >
                  {category.completed ? 'Ulangi' : 'Mulai'} Quiz →
                </Button>
                {category.completed && category.score && (
                  <p className="text-center text-sm text-success mt-2">
                    Skor terbaik: {category.score}/100
                  </p>
                )}
              </CardBody>
            </Card>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">Tidak ada kategori yang cocok</p>
          </div>
        )}
      </div>
    </main>
  );
}
