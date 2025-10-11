'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function NotFound({ params }) {
  const router = useRouter();
  const locale = params?.locale || 'en';
  const t = useTranslations('NotFound');

  useEffect(() => {
    const timeout = setTimeout(() => router.replace(`/${locale}`), 2000);
    return () => clearTimeout(timeout);
  }, [router, locale]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
      <p className="mb-6">{t('message')}</p>
      <Link href={`/${locale}`} className="text-blue-500 underline">
        {t('goHome')}
      </Link>
    </div>
  );
}
