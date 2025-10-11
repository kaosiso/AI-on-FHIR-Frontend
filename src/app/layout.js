import { Geist, Geist_Mono } from "next/font/google"; // 👈 ADD FONT IMPORTS
import "./globals.css";
import NextIntlProviderWrapper from "@/lib/NextIntlProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const fontClasses = `${geistSans.variable} ${geistMono.variable} antialiased`;


export default async function RootLayout({ children }) {

  const messages = (await import("../../messages/en.json")).default;

  return (
    <html lang="en" className={fontClasses}> 
      <body>
        <NextIntlProviderWrapper messages={messages} locale="en" timeZone="WAT">
          {children}
        </NextIntlProviderWrapper>
      </body>
    </html>
  );
}