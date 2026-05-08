import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import connectDB from "@/lib/db";
import Part from "@/models/Part";
import { auth } from "@/lib/auth";
import OfferForm from "@/components/OfferForm";
import PartImageGallery from "@/components/PartImageGallery";
import { ChevronLeft, Heart, Share2, Phone, Mail, MapPin } from "lucide-react";

export const revalidate = 60;

async function getPart(id: string) {
  await connectDB();
  try {
    const part = await Part.findById(id).lean();
    return part ? JSON.parse(JSON.stringify(part)) : null;
  } catch {
    return null;
  }
}

const WA_ICON = (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.849L.073 23.927l6.244-1.634A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.688-.502-5.23-1.38l-.375-.222-3.88 1.016 1.035-3.784-.244-.389A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default async function PartDetailPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = await params;
  const [part, session] = await Promise.all([getPart(id), auth()]);

  if (!part) notFound();

  const waPhone = part.contact.phone.replace(/\D/g, "");
  const waUrl = `https://wa.me/${waPhone}`;

  const conditionLabel: Record<string, string> = {
    new: "New",
    used: "Used · Good",
    refurbished: "Refurbished",
  };

  const typeLabel: Record<string, string> = {
    electrical: "Electrical",
    mechanical: "Mechanical",
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Top bar: Back + Save/Share */}
        <div className="flex items-center justify-between mb-5">
          <Link
            href="/parts"
            className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer cursor-pointer"
          >
            <ChevronLeft size={16} />
            Back to results
          </Link>
          <div className="flex items-center gap-4">
            <button className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer cursor-pointer">
              <Heart size={15} />
              Save
            </button>
            <button className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer cursor-pointer">
              <Share2 size={15} />
              Share
            </button>
          </div>
        </div>

        {/* Main card */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-6">
              {/* ── Left: image gallery ── */}
              <PartImageGallery images={part.images} title={part.title} />
              {/* Make an Offer */}
              <div className="border border-zinc-200 rounded-xl p-4">
                {part.status === "active" ? (
                  <>
                    <p className="font-bold text-zinc-800 mb-3">
                      Make an Offer
                    </p>
                    <OfferForm
                      partId={part._id}
                      isLoggedIn={!!session}
                      askingPrice={part.askingPrice}
                    />
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full py-6">
                    <span className="text-sm text-zinc-400 font-medium">
                      Part sold
                    </span>
                  </div>
                )}
              </div>
            </div>
            {/* ── Right: all details ── */}
            <div className="flex flex-col gap-4">
              {/* Title + model + price + tags */}
              <div>
                <h1 className="text-2xl font-bold text-zinc-900">
                  {part.title}
                </h1>
                <p className="text-sm text-zinc-500 mt-0.5">
                  {part.carBrand} {part.carModel} {part.year}
                </p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {part.type && (
                    <span className="px-2.5 py-0.5 bg-zinc-100 text-zinc-600 rounded text-xs font-semibold">
                      {typeLabel[part.type] ?? part.type}
                    </span>
                  )}
                  {part.condition && (
                    <span className="px-2.5 py-0.5 bg-accent/10 text-primary rounded text-xs font-semibold">
                      {conditionLabel[part.condition] ?? part.condition}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              {part.description && (
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {part.description}
                </p>
              )}

              {/* Compatible With */}
              <div className="border border-zinc-100 rounded-xl p-4 bg-zinc-50/50">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                  Compatible With
                </p>
                <div className="space-y-1.5 text-sm">
                  <div className="flex gap-2">
                    <span className="w-14 text-zinc-400 shrink-0">Brand</span>
                    <span className="text-zinc-400">:</span>
                    <span className="font-semibold text-zinc-800">
                      {part.carBrand}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-14 text-zinc-400 shrink-0">Model</span>
                    <span className="text-zinc-400">:</span>
                    <span className="font-semibold text-zinc-800">
                      {part.carModel}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <span className="w-14 text-zinc-400 shrink-0">Year</span>
                    <span className="text-zinc-400">:</span>
                    <span className="font-semibold text-zinc-800">
                      {part.year}
                    </span>
                  </div>
                  {part.category && (
                    <div className="flex gap-2">
                      <span className="w-14 text-zinc-400 shrink-0">
                        Category
                      </span>
                      <span className="text-zinc-400">:</span>
                      <span className="font-semibold text-zinc-800">
                        {part.category}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Make an Offer + Owner Information */}
              {/* Owner Information */}
              <div className="border border-zinc-200 rounded-xl p-4 flex flex-col gap-3">
                <p className="font-bold text-zinc-800">Owner Information</p>

                {/* Avatar + name */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-500 font-bold text-sm shrink-0">
                    {part.contact.name?.[0]?.toUpperCase() ?? "?"}
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-800 text-sm leading-tight">
                      {part.contact.name}
                    </p>
                    <p className="text-xs text-zinc-400">Verified seller</p>
                  </div>
                </div>

                {/* Contact rows */}
                <div className="space-y-2">
                  {part.contact.phone && (
                    <div className="flex items-center gap-2 text-xs text-zinc-600">
                      <Phone size={13} className="text-zinc-400 shrink-0" />
                      <span>{part.contact.phone}</span>
                    </div>
                  )}
                  {part.contact.email && (
                    <div className="flex items-center gap-2 text-xs text-zinc-600">
                      <Mail size={13} className="text-zinc-400 shrink-0" />
                      <span className="truncate">{part.contact.email}</span>
                    </div>
                  )}
                  {part.contact.address && (
                    <div className="flex items-center gap-2 text-xs text-zinc-600">
                      <MapPin size={13} className="text-zinc-400 shrink-0" />
                      <span>{part.contact.address}</span>
                    </div>
                  )}
                </div>

                {/* WhatsApp button */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-2.5 rounded-lg text-sm font-bold hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  {WA_ICON}
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
