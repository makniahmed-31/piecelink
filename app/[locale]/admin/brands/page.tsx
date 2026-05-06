import connectDB from "@/lib/db";
import Brand from "@/models/Brand";
import { createBrand, deleteBrand } from "@/actions/brand";

async function getBrands() {
  await connectDB();
  const brands = await Brand.find().sort({ name: 1 }).lean();
  return JSON.parse(JSON.stringify(brands));
}

export default async function AdminBrandsPage() {
  const brands = await getBrands();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">
        Marques & Modèles
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Brands list */}
        <div className="space-y-3">
          {brands.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-xl p-8 text-center text-zinc-400">
              Aucune marque. Commencez par en ajouter une.
            </div>
          ) : (
            brands.map((brand: any) => (
              <div
                key={brand._id}
                className="bg-white border border-zinc-200 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-zinc-900">
                    {brand.name}
                  </span>
                  <form action={deleteBrand.bind(null, brand._id)}>
                    <button
                      type="submit"
                      className="text-xs text-red-500 hover:text-red-700 hover:underline cursor-pointer font-medium cursor-pointer"
                    >
                      Supprimer
                    </button>
                  </form>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {brand.models.map((m: string) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 bg-zinc-100 text-zinc-600 text-xs rounded-md"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
        {/* Add brand form */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 self-start">
          <h2 className="font-semibold text-zinc-800 mb-4">
            Ajouter une Marque
          </h2>
          <form action={createBrand} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">
                Nom de la marque *
              </label>
              <input
                name="name"
                required
                placeholder="ex: Toyota"
                className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">
                Modèles (un par ligne) *
              </label>
              <textarea
                name="models"
                required
                rows={5}
                placeholder={"Corolla\nCamry\nRAV4\nHilux"}
                className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none font-mono"
              />
            </div>
            <button
              type="submit"
              className="bg-accent text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Ajouter la Marque
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
