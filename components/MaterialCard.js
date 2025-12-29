import Link from 'next/link';
import { BookOpen, Clock } from 'lucide-react';

export default function MaterialCard({ material }) {
  const categoryColors = {
    'Struktur Data': 'bg-blue-100 text-blue-700',
    'Jaringan': 'bg-green-100 text-green-700',
    'Database': 'bg-purple-100 text-purple-700',
    'Pemrograman': 'bg-orange-100 text-orange-700',
    'Algoritma': 'bg-red-100 text-red-700',
    'Umum': 'bg-gray-100 text-gray-700'
  };

  const colorClass = categoryColors[material.category] || categoryColors['Umum'];

  return (
    <Link href={`/learning/${material.slug}`}>
      <div className="group h-full bg-white rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colorClass}`}>
              {material.category}
            </span>
            <BookOpen className="text-gray-400 group-hover:text-blue-500 transition-colors" size={20} />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {material.title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {material.description || 'Klik untuk membaca materi lengkap'}
          </p>
          
          {material.duration && (
            <div className="flex items-center text-gray-500 text-xs">
              <Clock size={14} className="mr-1" />
              <span>{material.duration}</span>
            </div>
          )}
        </div>
        
        <div className="h-1 bg-gradient-to-r from-blue-500 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
      </div>
    </Link>
  );
}
