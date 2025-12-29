'use client';

import { useState } from 'react';
import MaterialCard from '@/components/MaterialCard';
import { Search, GraduationCap, BookOpen } from 'lucide-react';

export default function HomePage({ materials }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMaterials = materials.filter(material =>
    material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    material.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (material.description || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <GraduationCap size={64} />
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Platform E-Learning UAS
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Belajar efektif dengan materi lengkap dan terstruktur untuk persiapan Ujian Akhir Semester
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Cari materi berdasarkan judul atau kategori..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 border-0 focus:ring-4 focus:ring-blue-300 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Materials Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          <BookOpen className="mr-3 text-blue-600" size={32} />
          <h2 className="text-3xl font-bold text-gray-900">
            Daftar Materi Pembelajaran
          </h2>
        </div>

        {filteredMaterials.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              Tidak ada materi yang ditemukan. Silakan coba kata kunci lain.
            </p>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              Menampilkan {filteredMaterials.length} materi
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials.map(material => (
                <MaterialCard key={material.slug} material={material} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 Platform E-Learning UAS. Dibuat dengan Next.js dan Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
