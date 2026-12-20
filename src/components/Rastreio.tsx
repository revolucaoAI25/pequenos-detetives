'use client';
import Script from 'next/script';

/** Pixel da Utmify (manda para a Meta) + script de UTMs nos links de checkout. Configure as variáveis na Vercel. */
export default function Rastreio() {
  const pixel = process.env.NEXT_PUBLIC_UTMIFY_PIXEL_ID;
  return (
    <>
      {pixel && (
        <Script id="utmify-pixel" strategy="afterInteractive">{`window.pixelId="${pixel}";var a=document.createElement("script");a.async=1;a.defer=1;a.src="https://cdn.utmify.com.br/scripts/pixel/pixel.js";document.head.appendChild(a);`}</Script>
      )}
      <Script src="https://cdn.utmify.com.br/scripts/utms/latest.js" data-utmify-prevent-xcod-sck="" data-utmify-prevent-subids="" strategy="afterInteractive" />
    </>
  );
}
