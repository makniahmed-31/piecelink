import { getTranslations } from 'next-intl/server';
import { redirect } from '@/i18n/navigation';
import { auth } from '@/lib/auth';
import connectDB from '@/lib/db';
import Offer from '@/models/Offer';
import { Link } from '@/i18n/navigation';

async function getUserOffers(email: string) {
  await connectDB();
  const offers = await Offer.find({ buyerEmail: email }).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(offers));
}

export default async function OffersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const session = await auth();
  if (!session) redirect({ href: '/', locale });

  const [t, offers] = await Promise.all([
    getTranslations('offers'),
    getUserOffers(session!.user!.email!),
  ]);

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    accepted: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('title')}</h1>

      {offers.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="mb-4">{t('noOffers')}</p>
          <Link href="/parts" className="text-blue-600 hover:underline">Browse parts →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {offers.map((offer: any) => (
            <div key={offer._id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-gray-900">{offer.partTitle}</p>
                  <p className="text-blue-600 font-bold text-lg mt-1">
                    {offer.amount.toLocaleString()} DZD
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(offer.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`shrink-0 px-3 py-1 rounded-full text-sm font-medium ${statusColors[offer.status]}`}>
                  {t(offer.status as 'pending' | 'accepted' | 'rejected')}
                </span>
              </div>
              {offer.status === 'accepted' && (
                <p className="mt-3 text-sm text-green-700 bg-green-50 rounded-lg px-3 py-2">
                  {t('acceptedInfo')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
