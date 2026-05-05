'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { signIn, signOut } from 'next-auth/react';
import type { Session } from 'next-auth';

interface NavbarProps {
  session: Session | null;
  locale: string;
}

export default function Navbar({ session, locale }: NavbarProps) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(newLocale: string) {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">Piece</span>
            <span className="text-2xl font-bold text-gray-800">Link</span>
          </Link>

          {/* Center nav */}
          <div className="hidden sm:flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              {t('home')}
            </Link>
            <Link href="/parts" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              {t('parts')}
            </Link>
            {session && (
              <Link href="/offers" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                {t('myOffers')}
              </Link>
            )}
            {session?.user?.role === 'admin' && (
              <Link href="/admin" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                {t('admin')}
              </Link>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex items-center gap-1 text-sm border rounded-md overflow-hidden">
              <button
                onClick={() => switchLocale('fr')}
                className={`px-2 py-1 transition-colors ${locale === 'fr' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                FR
              </button>
              <button
                onClick={() => switchLocale('ar')}
                className={`px-2 py-1 transition-colors ${locale === 'ar' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                AR
              </button>
            </div>

            {/* Auth */}
            {session ? (
              <div className="flex items-center gap-2">
                {session.user?.image && (
                  <img src={session.user.image} alt="" className="w-8 h-8 rounded-full" />
                )}
                <button
                  onClick={() => signOut()}
                  className="text-sm text-gray-600 hover:text-red-600 transition-colors"
                >
                  {t('signOut')}
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn('google')}
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                {t('signIn')}
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
