import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';

interface Part {
  _id: string;
  title: string;
  carBrand: string;
  carModel: string;
  year: number;
  type: string;
  condition: string;
  askingPrice: number;
  images: string[];
  status: string;
}

export default function PartCard({ part }: { part: Part }) {
  const t = useTranslations('parts');

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative h-48 bg-gray-100">
        {part.images[0] ? (
          <Image
            src={part.images[0]}
            alt={part.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute top-2 start-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            part.condition === 'new' ? 'bg-green-100 text-green-800' :
            part.condition === 'used' ? 'bg-yellow-100 text-yellow-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {t(`condition.${part.condition}`)}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 truncate">{part.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{part.carBrand} {part.carModel} · {part.year}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-blue-600 font-bold text-lg">
            {part.askingPrice.toLocaleString()} DZD
          </span>
          <Link
            href={`/parts/${part._id}`}
            className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t('viewDetails')}
          </Link>
        </div>
      </div>
    </div>
  );
}
