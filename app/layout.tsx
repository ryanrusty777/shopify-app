import './globals.css';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Sawarabi_Mincho } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
});

const sawarabi = Sawarabi_Mincho({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-sawarabi',
});

export const metadata: Metadata = {
   robots: {
    index: false,
    follow: false,
  },
  title: 'Shopify sample App',
  description: 'This is a sample Website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${cormorant.variable} ${sawarabi.variable}`}>
      <body className="font-[var(--font-sawarabi)]">
        <Header /> 
          {children}
        <Footer />
      </body>
    </html>
  );
}
