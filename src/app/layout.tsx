import type { Metadata, Viewport } from 'next';
import './globals.css';
import Rastreio from '@/components/Rastreio';

export const metadata: Metadata = {
  title: 'Pequenos Detetives · 300 mistérios para tirar seu filho da tela',
  description: '300 mistérios e desafios para imprimir, separados por idade (4 a 10 anos). É só imprimir e entregar.',
  robots: { index: false },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FFF8E9' };

const pixel = (process.env.NEXT_PUBLIC_UTMIFY_PIXEL_ID || '').replace(/[^a-zA-Z0-9]/g, '');

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <link rel="preload" as="image" href="/img/capa.webp" />
        <link rel="preconnect" href="https://cdn.utmify.com.br" />
        <link rel="preconnect" href="https://tracking.utmify.com.br" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        {pixel ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.pixelId="${pixel}";var a=document.createElement("script");a.async=1;a.defer=1;a.src="https://cdn.utmify.com.br/scripts/pixel/pixel.js";document.head.appendChild(a);`,
            }}
          />
        ) : null}
      </head>
      <body>
        {children}
        <Rastreio />
      </body>
    </html>
  );
}
