'use client';

import { NextIntlClientProvider } from 'next-intl';

export default function NextIntlProviderWrapper({ messages, locale, children }) {

  return (
    <NextIntlClientProvider messages={messages} locale={locale}  timeZone="Europe/Vienna" >
      {children}
    </NextIntlClientProvider>
  );
}