import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import connectDB from '@/lib/db';
import Part from '@/models/Part';
import { auth } from '@/lib/auth';
import OfferForm from '@/components/OfferForm';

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

export default async function PartDetailPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = await params;
  const [part, session, t] = await Promise.all([
    getPart(id),
    auth(),
    getTranslations('part'),
  ]);

  if (!part) notFound();

  const waPhone = part.contact.phone.replace(/\D/g, '');
  const waUrl = `https://wa.me/${waPhone}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Images */}
        <div className="space-y-3">
          {part.images.length > 0 ? (
            <>
              <div className="relative h-80 rounded-xl overflow-hidden bg-gray-100">
                <Image src={part.images[0]} alt={part.title} fill className="object-cover" />
              </div>
              {part.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {part.images.slice(1, 5).map((img: string, i: number) => (
                    <div key={i} className="relative h-20 rounded-lg overflow-hidden bg-gray-100">
                      <Image src={img} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="h-80 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{part.title}</h1>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {part.askingPrice.toLocaleString()} DZD
            </p>
          </div>

          {/* Specs */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h2 className="font-semibold text-gray-700 mb-3">{t('specs')}</h2>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {[
                [t('brand'), part.carBrand],
                [t('model'), part.carModel],
                [t('year'), part.year],
                [t('type'), part.type],
                [t('category'), part.category],
                [t('condition'), part.condition],
              ].map(([label, value]) => (
                <div key={String(label)}>
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="font-medium text-gray-900 capitalize">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Description */}
          <div>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{part.description}</p>
          </div>

          {/* Contact */}
          <div className="border border-gray-200 rounded-xl p-4 space-y-2">
            <h2 className="font-semibold text-gray-700">{t('contact')}</h2>
            <p className="text-sm text-gray-600">{part.contact.name}</p>
            <p className="text-sm text-gray-600">{t('phone')}: {part.contact.phone}</p>
            <p className="text-sm text-gray-600">{t('email')}: {part.contact.email}</p>
            <p className="text-sm text-gray-600">{t('address')}: {part.contact.address}</p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors mt-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.849L.073 23.927l6.244-1.634A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.688-.502-5.23-1.38l-.375-.222-3.88 1.016 1.035-3.784-.244-.389A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              {t('whatsapp')}
            </a>
          </div>

          {/* Offer form */}
          {part.status === 'active' && (
            <div className="border border-blue-100 bg-blue-50 rounded-xl p-4">
              <h2 className="font-semibold text-gray-700 mb-3">{t('makeOffer')}</h2>
              <OfferForm partId={part._id} isLoggedIn={!!session} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
