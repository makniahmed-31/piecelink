import Image from "next/image";
import connectDB from "@/lib/db";
import Brand from "@/models/Brand";
import { deleteBrand } from "@/actions/brand";
import BrandForm from "@/components/admin/BrandForm";
import BrandLogoUpload from "@/components/admin/BrandLogoUpload";

async function getBrands() {
  await connectDB();
  const brands = await Brand.find().sort({ name: 1 }).lean();
  return JSON.parse(JSON.stringify(brands));
}
export default async function AdminBrandsPage() {
  const brands = await getBrands();
  console.log("brands", brands);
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
                  <div className="flex items-center gap-2">
                    {brand.logo && (
                      <div className="relative w-8 h-8 shrink-0">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          className="object-contain"
                        />
                      </div>
                    )}
                    <span className="font-semibold text-zinc-900">
                      {brand.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BrandLogoUpload id={brand._id} hasLogo={!!brand.logo} />
                    <form action={deleteBrand.bind(null, brand._id)}>
                      <button
                        type="submit"
                        className="text-xs text-red-500 hover:text-red-700 hover:underline cursor-pointer font-medium"
                      >
                        Supprimer
                      </button>
                    </form>
                  </div>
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
          <h2 className="font-semibold text-zinc-800 mb-4">Add Brand</h2>
          <BrandForm cloudName={process.env.CLOUDINARY_CLOUD_NAME!} />
        </div>
      </div>
    </div>
  );
}
