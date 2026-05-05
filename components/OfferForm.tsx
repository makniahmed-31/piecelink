'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { makeOffer } from '@/actions/offer';

interface OfferFormProps {
  partId: string;
  isLoggedIn: boolean;
}

export default function OfferForm({ partId, isLoggedIn }: OfferFormProps) {
  const t = useTranslations('part');
  const tCommon = useTranslations('common');
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'rejected' | 'error'>('idle');
  const [message, setMessage] = useState('');

  if (!isLoggedIn) {
    return (
      <p className="text-sm text-gray-500 italic">{t('loginToOffer')}</p>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || !phone) return;
    setStatus('loading');
    try {
      const result = await makeOffer(partId, Number(amount), phone);
      if (result.rejected) {
        setStatus('rejected');
        setMessage(t('offerRejected'));
      } else if (result.alreadyExists) {
        setStatus('error');
        setMessage(t('alreadyOffered'));
      } else {
        setStatus('success');
        setMessage(t('offerSent'));
        setAmount('');
        setPhone('');
      }
    } catch {
      setStatus('error');
      setMessage(tCommon('error'));
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('offerAmount')}</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min={1}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('yourPhone')}</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          placeholder="+213..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {message && (
        <p className={`text-sm font-medium ${status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading' || status === 'success'}
        className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? '...' : t('submitOffer')}
      </button>
    </form>
  );
}
