import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';
import connectDB from '@/lib/db';
import Part from '@/models/Part';
import Brand from '@/models/Brand';
import PartCard from '@/components/PartCard';
import PartFilters from '@/components/PartFilters';
import { Link } from '@/i18n/navigation';

const PAGE_SIZE = 12;

interface SearchParams {
  brand?: string;
  model?: string;
  type?: string;
  condition?: string;
  yearFrom?: string;
  yearTo?: string;
  page?: string;
  q?: string;
}

async function getParts(sp: SearchParams) {
  await connectDB();

  const query: Record<string, unknown> = { status: 'active' };
  if (sp.brand) query.carBrand = sp.brand;
  if (sp.model) query.carModel = sp.model;
  if (sp.type) query.type = sp.type;
  if (sp.condition) query.condition = sp.condition;
  if (sp.yearFrom || sp.yearTo) {
    query.year = {};
    if (sp.yearFrom) (query.year as any).$gte = Number(sp.yearFrom);
    if (sp.yearTo) (query.year as any).$lte = Number(sp.yearTo);
  }
  if (sp.q) query.title = { $regex: sp.q, $options: 'i' };

  const page = Math.max(1, Number(sp.page ?? 1));
  const total = await Part.countDocuments(query);
  const parts = await Part.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE)
    .lean();

  return { parts: JSON.parse(JSON.stringify(parts)), total, page, totalPages: Math.ceil(total / PAGE_SIZE) };
}

async function getBrands() {
  await connectDB();
  const brands = await Brand.find().sort({ name: 1 }).lean();
  return JSON.parse(JSON.stringify(brands));
}

export default async function PartsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const t = await getTranslations('parts');
  const [{ parts, total, page, totalPages }, brands] = await Promise.all([
    getParts(sp),
    getBrands(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('title')}</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar filters */}
        <aside className="lg:w-64 shrink-0">
          <Suspense>
            <PartFilters brands={brands} />
          </Suspense>
        </aside>

        {/* Parts grid */}
        <div className="flex-1">
          {parts.length === 0 ? (
            <div className="text-center py-20 text-gray-400">{t('noResults')}</div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {parts.map((part: any) => (
                  <PartCard key={part._id} part={part} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-10">
                  {page > 1 && (
                    <Link
                      href={`/parts?${new URLSearchParams({ ...sp, page: String(page - 1) })}`}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                    >
                      {t('prev')}
                    </Link>
                  )}
                  <span className="text-sm text-gray-600">
                    {t('page')} {page} / {totalPages}
                  </span>
                  {page < totalPages && (
                    <Link
                      href={`/parts?${new URLSearchParams({ ...sp, page: String(page + 1) })}`}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                    >
                      {t('next')}
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
