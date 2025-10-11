import "../globals.css";
import NextIntlProviderWrapper from "@/lib/NextIntlProvider";

export default async function LocaleLayout({ children, params }) {
const { locale } = await params;   
  let messages;
  try {
    messages = (await import(`../../../messages/${locale}.json`)).default;
  } catch {
    messages = (await import("../../../messages/en.json")).default;
  }

  return (
    <>
     <> 
        <NextIntlProviderWrapper messages={messages} locale={locale} >
          {children}
        </NextIntlProviderWrapper>
      </>
    </>
  );
}