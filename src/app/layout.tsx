import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Poker Title Loans | Fast Cash, Keep Your Car',
    template: '%s | Poker Title Loans'
  },
  description: 'Fast cash with your car title. Serving FL & CA. Keep driving. Quick approval. Licensed lender. Apply today!',
  keywords: ['title loans', 'car title loans', 'auto title loans', 'Florida title loans', 'California title loans', 'fast cash', 'same day loans'],
  authors: [{ name: 'Poker Title Loans' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Poker Title Loans'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@300;400;600;700&family=Inter:wght@300;400;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header phone="(800) 555-1234" />
        <main>{children}</main>
        <Footer phone="(800) 555-1234" />
      </body>
    </html>
  );
}
