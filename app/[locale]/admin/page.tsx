import { getTranslations } from 'next-intl/server';
import connectDB from '@/lib/db';
import Part from '@/models/Part';
import Offer from '@/models/Offer';

async function getStats() {
  await connectDB();
  const [totalParts, activeParts, soldParts, pendingOffers, recentOffers] = await Promise.all([
    Part.countDocuments(),
    Part.countDocuments({ status: 'active' }),
    Part.countDocuments({ status: 'sold' }),
    Offer.countDocuments({ status: 'pending' }),
    Offer.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);
  return { totalParts, activeParts, soldParts, pendingOffers, recentOffers: JSON.parse(JSON.stringify(recentOffers)) };
}

export default async function AdminDashboard() {
  const [t, { totalParts, activeParts, soldParts, pendingOffers, recentOffers }] = await Promise.all([
    getTranslations('admin'),
    getStats(),
  ]);

  const stats = [
    { label: t('totalParts'), value: totalParts, color: 'bg-blue-500' },
    { label: t('activeParts'), value: activeParts, color: 'bg-green-500' },
    { label: t('soldParts'), value: soldParts, color: 'bg-gray-500' },
    { label: t('pendingOffers'), value: pendingOffers, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{t('dashboard')}</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className={`w-10 h-10 ${color} rounded-lg mb-3`} />
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent offers */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="font-semibold text-gray-700 mb-4">{t('recentOffers')}</h2>
        {recentOffers.length === 0 ? (
          <p className="text-gray-400 text-sm">{t('noOffers')}</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-2">{t('buyer')}</th>
                <th className="pb-2">{t('parts')}</th>
                <th className="pb-2">Montant</th>
                <th className="pb-2">{t('status')}</th>
              </tr>
            </thead>
            <tbody>
              {recentOffers.map((offer: any) => (
                <tr key={offer._id} className="border-b border-gray-50">
                  <td className="py-2">{offer.buyerName}</td>
                  <td className="py-2 text-gray-600">{offer.partTitle}</td>
                  <td className="py-2 font-medium">{offer.amount.toLocaleString()} TND</td>
                  <td className="py-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      offer.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      offer.status === 'accepted' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {offer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
