import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { auth } from '@/lib/auth';
import Navbar from '@/components/Navbar';
import HtmlAttributes from '@/components/HtmlAttributes';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'PieceLink — Marketplace Pièces Auto',
  description: 'Achetez et vendez des pièces de voiture',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as 'fr' | 'ar')) notFound();

  const messages = await getMessages();
  const session = await auth();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <NextIntlClientProvider messages={messages}>
      <HtmlAttributes lang={locale} dir={dir} />
      <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <Navbar session={session} locale={locale} />
        <main>{children}</main>
      </div>
    </NextIntlClientProvider>
  );
}
