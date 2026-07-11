'use client';

import { useRef, useState, useTransition } from 'react';
import { useRouter } from '@/i18n/navigation';
import { updateBrandLogo } from '@/actions/brand';

export default function BrandLogoUpload({ id, hasLogo }: { id: string; hasLogo: boolean }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<'idle' | 'saved' | 'notfound'>('idle');

  function flash(s: 'saved' | 'notfound') {
    setStatus(s);
    setTimeout(() => setStatus('idle'), 2000);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('logoFile', file);
    startTransition(async () => {
      await updateBrandLogo(id, fd);
      router.refresh();
      flash('saved');
      if (fileRef.current) fileRef.current.value = '';
    });
  }

  if (status === 'saved') return <span className="text-xs text-green-600 font-medium">Saved ✓</span>;
  if (pending) return <span className="text-xs text-zinc-400">Working…</span>;

  return (
    <label className="text-xs text-zinc-500 hover:underline cursor-pointer font-medium">
        {hasLogo ? 'Change logo' : 'Upload logo'}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </label>
  );
}
