import './globals.css';
import { Noto_Sans_Bengali, Plus_Jakarta_Sans } from 'next/font/google';
import { LanguageProvider } from '@/lib/LanguageContext';
import { SiteConfigProvider } from '@/lib/SiteConfigContext';

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-bangla',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-latin',
});

export const metadata = {
  title: 'Next Tawaf — Hajj, Umrah & Air Ticketing',
  description:
    'Trusted Umrah, Hajj, and international air ticketing services with custom package builder and live pricing.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className={`${notoSansBengali.variable} ${plusJakartaSans.variable}`}>
      <body>
        <LanguageProvider>
          <SiteConfigProvider>{children}</SiteConfigProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}