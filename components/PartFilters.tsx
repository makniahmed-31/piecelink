'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { useCallback, useState, useEffect } from 'react';

interface Brand {
  _id: string;
  name: string;
  models: string[];
}

interface PartFiltersProps {
  brands: Brand[];
}

export default function PartFilters({ brands }: PartFiltersProps) {
  const t = useTranslations('parts.filters');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [brand, setBrand] = useState(searchParams.get('brand') ?? '');
  const [modelVal, setModelVal] = useState(searchParams.get('model') ?? '');
  const [type, setType] = useState(searchParams.get('type') ?? '');
  const [condition, setCondition] = useState(searchParams.get('condition') ?? '');
  const [yearFrom, setYearFrom] = useState(searchParams.get('yearFrom') ?? '');
  const [yearTo, setYearTo] = useState(searchParams.get('yearTo') ?? '');

  const selectedBrand = brands.find((b) => b.name === brand);
  const tType = useTranslations('parts.type');
  const tCond = useTranslations('parts.condition');
  const tCommon = useTranslations('common');

  const apply = useCallback(() => {
    const params = new URLSearchParams();
    if (brand) params.set('brand', brand);
    if (modelVal) params.set('model', modelVal);
    if (type) params.set('type', type);
    if (condition) params.set('condition', condition);
    if (yearFrom) params.set('yearFrom', yearFrom);
    if (yearTo) params.set('yearTo', yearTo);
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
  }, [brand, modelVal, type, condition, yearFrom, yearTo, pathname, router]);

  function reset() {
    setBrand(''); setModelVal(''); setType(''); setCondition(''); setYearFrom(''); setYearTo('');
    router.push(pathname);
  }

  useEffect(() => { setModelVal(''); }, [brand]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-4">
      {/* Brand */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('brand')}</label>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">{t('allBrands')}</option>
          {brands.map((b) => (
            <option key={b._id} value={b.name}>{b.name}</option>
          ))}
        </select>
      </div>

      {/* Model */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('model')}</label>
        <select
          value={modelVal}
          onChange={(e) => setModelVal(e.target.value)}
          disabled={!selectedBrand}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        >
          <option value="">{t('allModels')}</option>
          {selectedBrand?.models.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      {/* Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('type')}</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">{t('allTypes')}</option>
          <option value="electrical">{tType('electrical')}</option>
          <option value="mechanical">{tType('mechanical')}</option>
        </select>
      </div>

      {/* Condition */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('condition')}</label>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">{t('allConditions')}</option>
          <option value="new">{tCond('new')}</option>
          <option value="used">{tCond('used')}</option>
          <option value="refurbished">{tCond('refurbished')}</option>
        </select>
      </div>

      {/* Year range */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('yearFrom')}</label>
          <input
            type="number"
            value={yearFrom}
            onChange={(e) => setYearFrom(e.target.value)}
            placeholder="2000"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('yearTo')}</label>
          <input
            type="number"
            value={yearTo}
            onChange={(e) => setYearTo(e.target.value)}
            placeholder="2024"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={apply}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          {tCommon('save')}
        </button>
        <button
          onClick={reset}
          className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          {t('reset')}
        </button>
      </div>
    </div>
  );
}
