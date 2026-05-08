import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import connectDB from "@/lib/db";
import Part from "@/models/Part";
import Brand from "@/models/Brand";
import PartCard from "@/components/PartCard";
import PartFilters from "@/components/PartFilters";
import { Link } from "@/i18n/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SortSelect from "@/components/SortSelect";

const PAGE_SIZE = 12;

interface SearchParams {
  brand?: string;
  model?: string;
  type?: string;
  category?: string;
  condition?: string;
  yearFrom?: string;
  yearTo?: string;
  priceMin?: string;
  priceMax?: string;
  page?: string;
  q?: string;
  sort?: string;
}

async function getParts(sp: SearchParams) {
  await connectDB();

  const query: Record<string, unknown> = { status: "active" };
  if (sp.brand) query.carBrand = sp.brand;
  if (sp.model) query.carModel = sp.model;
  if (sp.type) query.type = sp.type;
  if (sp.category) query.category = sp.category;
  if (sp.condition) query.condition = sp.condition;
  if (sp.yearFrom || sp.yearTo) {
    query.year = {};
    if (sp.yearFrom) (query.year as Record<string, number>).$gte = Number(sp.yearFrom);
    if (sp.yearTo) (query.year as Record<string, number>).$lte = Number(sp.yearTo);
  }
  if (sp.priceMin || sp.priceMax) {
    query.askingPrice = {};
    if (sp.priceMin) (query.askingPrice as Record<string, number>).$gte = Number(sp.priceMin);
    if (sp.priceMax) (query.askingPrice as Record<string, number>).$lte = Number(sp.priceMax);
  }
  if (sp.q) {
    const rx = { $regex: sp.q, $options: "i" };
    query.$or = [
      { title: rx },
      { carBrand: rx },
      { carModel: rx },
      { description: rx },
      { category: rx },
    ];
  }

  const page = Math.max(1, Number(sp.page ?? 1));
  const total = await Part.countDocuments(query);

  let sortOption: Record<string, 1 | -1> = { createdAt: -1 };
  if (sp.sort === "oldest") sortOption = { createdAt: 1 };
  if (sp.sort === "price_low") sortOption = { askingPrice: 1 };
  if (sp.sort === "price_high") sortOption = { askingPrice: -1 };

  const parts = await Part.find(query)
    .sort(sortOption)
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE)
    .lean();

  return {
    parts: JSON.parse(JSON.stringify(parts)),
    total,
    page,
    totalPages: Math.ceil(total / PAGE_SIZE),
  };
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
  const t = await getTranslations("parts");
  const [{ parts, total, page, totalPages }, brands] = await Promise.all([
    getParts(sp),
    getBrands(),
  ]);

  const logoMap: Record<string, string> = {};
  for (const b of brands) {
    if (b.logo) logoMap[b.name] = b.logo;
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 1. Sidebar Filters (Sticky) */}
          <aside className="lg:w-72 shrink-0">
            <div className="sticky top-24 bg-white border border-zinc-200 rounded-xl p-5">
              <Suspense
                fallback={
                  <div className="h-96 animate-pulse bg-zinc-100 rounded-lg" />
                }
              >
                <PartFilters brands={brands} />
              </Suspense>
            </div>
          </aside>

          {/* 2. Main Content */}
          <div className="flex-1">
            {/* Header: Results Count & Sorting */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-zinc-900 font-medium">
                <span className="font-bold">{total.toLocaleString()}</span>{" "}
                {t("partsFound")}
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-600">
                <span>{t("sortBy")}:</span>
                <Suspense fallback={<div className="w-36 h-8 bg-zinc-100 rounded-lg animate-pulse" />}>
                  <SortSelect />
                </Suspense>
              </div>
            </div>

            {/* Product Grid */}
            {parts.length === 0 ? (
              <div className="bg-white border border-zinc-200 rounded-2xl py-24 text-center">
                <p className="text-zinc-400 font-medium">{t("noResults")}</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {parts.map((part: any) => (
                    <PartCard key={part._id} part={part} brandLogo={logoMap[part.carBrand]} />
                  ))}
                </div>

                {/* 3. Pagination (Numbered style from Piecelink.png) */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <Link
                      href={`/parts?${new URLSearchParams({ ...sp, page: String(Math.max(1, page - 1)) })}`}
                      className={`p-2 rounded-lg border ${page === 1 ? "text-zinc-300 border-zinc-100" : "text-zinc-600 border-zinc-200 hover:bg-white hover:shadow-sm"}`}
                    >
                      <ChevronLeft size={20} />
                    </Link>

                    {[...Array(totalPages)].map((_, i) => {
                      const p = i + 1;
                      // Logic to show limited numbers with ellipsis could be added here
                      return (
                        <Link
                          key={p}
                          href={`/parts?${new URLSearchParams({ ...sp, page: String(p) })}`}
                          className={`w-10 h-10 flex items-center justify-center rounded-lg border font-bold text-sm transition-all ${
                            page === p
                              ? "bg-green-600 border-green-600 text-white"
                              : "bg-white border-zinc-200 text-zinc-600 hover:border-green-600 hover:text-green-600"
                          }`}
                        >
                          {p}
                        </Link>
                      );
                    })}

                    <Link
                      href={`/parts?${new URLSearchParams({ ...sp, page: String(Math.min(totalPages, page + 1)) })}`}
                      className={`p-2 rounded-lg border ${page === totalPages ? "text-zinc-300 border-zinc-100" : "text-zinc-600 border-zinc-200 hover:bg-white hover:shadow-sm"}`}
                    >
                      <ChevronRight size={20} />
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
