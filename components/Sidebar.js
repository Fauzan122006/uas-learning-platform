'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Home, BookOpen } from 'lucide-react';

export default function Sidebar({ materials, currentSlug }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const SidebarContent = () => (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-green-500">
        <Link href="/" className="flex items-center text-white hover:text-gray-100 transition-colors">
          <Home size={20} className="mr-2" />
          <span className="font-semibold">Kembali ke Beranda</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-2">
          Daftar Materi
        </h2>
        
        <nav className="space-y-1">
          {materials.map((material) => {
            const isActive = material.slug === currentSlug;
            return (
              <Link
                key={material.slug}
                href={`/learning/${material.slug}`}
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-semibold border-l-4 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <BookOpen size={18} className="mr-3 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{material.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{material.category}</div>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-40 h-screen w-80 bg-white border-r border-gray-200 shadow-lg
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
