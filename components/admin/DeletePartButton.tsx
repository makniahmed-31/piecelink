'use client';

import { useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { deletePart } from '@/actions/part';

export default function DeletePartButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    setLoading(true);
    await deletePart(id);
    router.refresh();
  }

  if (confirming) {
    return (
      <span className="flex items-center gap-1">
        <button
          onClick={handleDelete}
          disabled={loading}
          className="text-xs text-red-600 font-medium hover:underline cursor-pointer disabled:opacity-50"
        >
          {loading ? '...' : 'Confirmer'}
        </button>
        <button onClick={() => setConfirming(false)} className="text-xs text-zinc-400 hover:underline cursor-pointer">
          Annuler
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-xs text-red-500 hover:text-red-700 font-medium hover:underline cursor-pointer cursor-pointer"
    >
      Supprimer
    </button>
  );
}
