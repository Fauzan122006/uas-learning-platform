import { getAllSlugs, getMaterialBySlug, getAllMaterials } from '@/lib/markdown';
import Sidebar from '@/components/Sidebar';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  
  if (!material) {
    return {
      title: 'Materi Tidak Ditemukan',
    };
  }

  return {
    title: `${material.title} - Platform E-Learning`,
    description: material.description || `Pelajari ${material.title}`,
  };
}

export default async function MaterialPage({ params }) {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  const allMaterials = getAllMaterials();

  if (!material) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Materi Tidak Ditemukan
          </h1>
          <p className="text-gray-600 mb-8">
            Materi yang Anda cari tidak tersedia.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="mr-2" size={20} />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar materials={allMaterials} currentSlug={slug} />
      
      <main className="flex-1 lg:ml-0">
        <article className="max-w-4xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8 pb-6 border-b border-gray-200">
            <Link
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition-colors"
            >
              <ArrowLeft className="mr-2" size={18} />
              Kembali ke Beranda
            </Link>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {material.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Tag size={16} className="mr-2 text-blue-600" />
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">
                  {material.category}
                </span>
              </div>
              
              {material.date && (
                <div className="flex items-center">
                  <Calendar size={16} className="mr-2" />
                  <span>{material.date}</span>
                </div>
              )}
            </div>
            
            {material.description && (
              <p className="mt-4 text-lg text-gray-600">
                {material.description}
              </p>
            )}
          </div>

          {/* Content */}
          <div className="mb-12">
            <MarkdownRenderer content={material.content} />
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-8 border-t border-gray-200">
            {material.order > 1 && allMaterials[material.order - 2] ? (
              <Link
                href={`/learning/${allMaterials[material.order - 2].slug}`}
                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                <ArrowLeft className="mr-2" size={18} />
                Materi Sebelumnya
              </Link>
            ) : (
              <div></div>
            )}
            
            {allMaterials[material.order] ? (
              <Link
                href={`/learning/${allMaterials[material.order].slug}`}
                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                Materi Selanjutnya
                <ArrowLeft className="ml-2 rotate-180" size={18} />
              </Link>
            ) : (
              <div></div>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
