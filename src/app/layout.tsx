import type { Metadata } from 'next';
import { CartProvider } from '@/lib/cart-context';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'МегаОпт — электронные компоненты, паяльное оборудование с 2001 года',
    template: '%s · МегаОпт'
  },
  description:
    'Торгово-производственная компания МЕГАОПТ. Радиодетали, паяльные станции, лабораторные блоки питания, инструменты для ремонта электроники. Опт и розница, доставка по России.',
  keywords: [
    'паяльное оборудование',
    'паяльные станции',
    'ELEMENT',
    'радиодетали',
    'электронные компоненты',
    'мегаопт'
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        {/* Manrope font: loaded via link to keep build environment-agnostic */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
