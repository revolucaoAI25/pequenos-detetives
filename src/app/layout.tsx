import type { Metadata, Viewport } from 'next';
import './globals.css';
import Rastreio from '@/components/Rastreio';

export const metadata: Metadata = {
  title: 'Pequenos Detetives · 300 mistérios para tirar seu filho da tela',
  description: '300 mistérios e desafios para imprimir, separados por idade (4 a 10 anos). É só imprimir e entregar.',
  robots: { index: false },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FFF8E9' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <link rel="preload" as="image" href="/img/capa.webp" />
      </head>
      <body>
        {children}
        <Rastreio />
      </body>
    </html>
  );
}
