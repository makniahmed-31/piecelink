import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import connectDB from '@/lib/db';
import Part from '@/models/Part';
import PartCard from '@/components/PartCard';

export const revalidate = 3600;

async function getFeaturedParts() {
  await connectDB();
  const parts = await Part.find({ status: 'active' })
    .sort({ createdAt: -1 })
    .limit(8)
    .lean();
  return JSON.parse(JSON.stringify(parts));
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  await params;
  const t = await getTranslations('home');
  const tParts = await getTranslations('parts');
  const parts = await getFeaturedParts();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t('heroTitle')}</h1>
          <p className="text-blue-100 text-lg mb-8">{t('heroSubtitle')}</p>
          <Link
            href="/parts"
            className="inline-block bg-white text-blue-700 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-colors shadow-lg"
          >
            {t('browse')}
          </Link>
        </div>
      </section>

      {/* Featured parts */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('featured')}</h2>
        {parts.length === 0 ? (
          <p className="text-gray-500">{tParts('noResults')}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {parts.map((part: any) => (
              <PartCard key={part._id} part={part} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
