import { redirect } from '@/i18n/navigation';
import { auth } from '@/lib/auth';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();
  if (!session || session.user?.role !== 'admin') {
    redirect({ href: '/', locale });
  }

  const t = await getTranslations('admin');

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 text-gray-100 flex flex-col shrink-0">
        <div className="p-4 border-b border-gray-700">
          <span className="font-bold text-blue-400">PieceLink</span>
          <span className="text-xs text-gray-400 block">Admin</span>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {[
            { href: '/admin', label: t('dashboard') },
            { href: '/admin/parts', label: t('parts') },
            { href: '/admin/offers', label: t('allOffers') },
            { href: '/admin/brands', label: t('brands') },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="block px-3 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 bg-gray-50 overflow-auto">
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
