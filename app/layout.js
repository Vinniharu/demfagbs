import { Lexend, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import { site } from '@/lib/site';

// latin-ext carries the naira sign.
const lexend = Lexend({ variable: '--font-lexend', subsets: ['latin', 'latin-ext'] });
const sourceSans = Source_Sans_3({ variable: '--font-source', subsets: ['latin', 'latin-ext'] });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Business loans in Ogun State`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  openGraph: { type: 'website', locale: 'en_NG', siteName: site.name },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#083619' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-NG" className={`${lexend.variable} ${sourceSans.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-forest px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
