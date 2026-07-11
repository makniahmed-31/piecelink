import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Zap, Settings } from "lucide-react";
import HomeSearchBar from "@/components/HomeSearchBar";
import connectDB from "@/lib/db";
import Part from "@/models/Part";
import Brand from "@/models/Brand";
import homePageImage from "@/public/home1.png";

interface PartDoc {
  _id: string;
  title: string;
  carBrand: string;
  carModel: string;
  year: number;
  askingPrice: number;
  images: string[];
}

interface BrandDoc {
  _id: string;
  name: string;
  logo?: string;
}

async function getLatestParts() {
  await connectDB();
  const parts = await Part.find({ status: "active" })
    .sort({ createdAt: -1 })
    .limit(4)
    .lean();
  return JSON.parse(JSON.stringify(parts));
}

async function getBrands() {
  await connectDB();
  const brands = await Brand.find().sort({ name: 1 }).limit(8).lean();
  return JSON.parse(JSON.stringify(brands));
}

export default async function Home() {
  const [parts, brands] = await Promise.all([getLatestParts(), getBrands()]);

  return (
    <div className="min-h-screen p-5 xl:p-0 bg-background text-zinc-900 font-sans">
      {/* Hero */}
      <section className="pt-4 pb-4 lg:p-0 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight">
              Find the right <br />
              <span className="text-primary">car parts, fast.</span>
            </h1>
            <p className="mt-4 text-zinc-500 text-lg max-w-md">
              Buy or sell car parts easily with trusted sellers and real offers.
            </p>

            <HomeSearchBar />
          </div>

          <div className="hidden md:block">
            <Image
              src={homePageImage}
              alt="Car parts"
              width={450}
              height={150}
              className="object-contain w-full h-110"
              priority
            />
          </div>
        </div>
      </section>{" "}
      {/* Latest Parts */}
      <section className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Latest Parts</h2>
          <Link
            href="/parts"
            className="text-primary text-sm font-bold hover:underline cursor-pointer"
          >
            View all
          </Link>
        </div>

        {parts.length === 0 ? (
          <div className="text-center py-20 text-zinc-400">
            <p>No parts listed yet.</p>
            <Link
              href="/admin/parts/new"
              className="text-primary text-sm mt-2 inline-block hover:underline cursor-pointer"
            >
              Add first part →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {parts.map((part: PartDoc) => (
              <Link
                key={part._id}
                href={`/parts/${part._id}`}
                className="bg-white border border-zinc-200 rounded-xl p-3 hover:shadow-lg transition-shadow group"
              >
                <div className="relative h-44 bg-zinc-100 rounded-lg mb-4 overflow-hidden">
                  {part.images[0] ? (
                    <Image
                      src={part.images[0]}
                      alt={part.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-300">
                      <svg
                        className="w-12 h-12"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <h3 className="font-bold text-zinc-800">{part.title}</h3>
                <p className="text-xs text-zinc-400 mb-2">
                  {part.carBrand} {part.carModel} {part.year}
                </p>
                <div className="text-primary font-bold">
                  {part.askingPrice.toLocaleString()} TND
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
      <section className="py-8 lg:py-16 max-w-7xl mx-auto">
        <div className="mt-5 lg:mt-10">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4">
            Shop by Category
          </h3>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/parts?type=electrical"
              className="flex-1 bg-white p-4 border rounded-xl flex items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-amber-50 rounded-lg text-amber-500 shrink-0">
                <Zap size={22} fill="currentColor" />
              </div>
              <div>
                <div className="font-bold text-sm">Electrical Parts</div>
                <div className="text-xs text-zinc-400">Browse now →</div>
              </div>
            </Link>
            <Link
              href="/parts?type=mechanical"
              className="flex-1 bg-white p-4 border rounded-xl flex items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600 shrink-0">
                <Settings size={22} />
              </div>
              <div>
                <div className="font-bold text-sm">Mechanical Parts</div>
                <div className="text-xs text-zinc-400">Browse now →</div>
              </div>
            </Link>
          </div>
        </div>
      </section>
      {/* Popular Brands */}
      <section className="max-w-7xl mx-auto pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Popular Brands</h2>
          <Link
            href="/parts"
            className="text-primary text-sm font-bold hover:underline cursor-pointer"
          >
            View all
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {brands.map((brand: BrandDoc) => (
            <Link
              key={brand._id}
              href={`/parts?brand=${encodeURIComponent(brand.name)}`}
              className="px-5 py-2.5 bg-white border border-zinc-200 rounded-lg flex items-center gap-2.5 hover:border-primary hover:text-primary transition-colors cursor-pointer cursor-pointer"
            >
              {brand.logo ? (
                <div className="relative w-6 h-6 shrink-0">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="w-6 h-6 bg-zinc-100 rounded-full shrink-0" />
              )}
              <span className="text-sm font-semibold">{brand.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
