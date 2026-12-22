'use client';
import { useEffect } from 'react';
import Script from 'next/script';

declare global {
  interface Window {
    fbq?: (...a: unknown[]) => void;
    pixelId?: string;
  }
}

const ehCheckout = (href: string) => /pay\.kiwify\.com\.br|kiwify\.app/i.test(href);
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Pixel da Utmify (manda para a Meta) + script de UTMs nos links de checkout.
 * O pixel começa a carregar já no <head> (ver layout). Aqui seguramos o clique no
 * checkout por um instante, para o "Iniciar checkout" sair antes de a página trocar.
 */
export default function Rastreio() {
  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || !ehCheckout(a.href) || a.target === '_blank') return;
      e.preventDefault();
      const prontoAntes = typeof window.fbq === 'function';
      // Pixel ainda carregando: espera um pouco por ele (até 1,5 s).
      for (let i = 0; i < 15 && typeof window.fbq !== 'function'; i++) await espera(100);
      // Se o clique veio antes do pixel, a Utmify não viu o clique: manda o evento direto.
      if (!prontoAntes && typeof window.fbq === 'function') {
        try { window.fbq('track', 'InitiateCheckout', { currency: 'BRL' }); } catch { /* ignora */ }
      }
      await espera(350);
      window.location.href = a.href; // href já com as UTMs que o script da Utmify colocou
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return <Script src="https://cdn.utmify.com.br/scripts/utms/latest.js" data-utmify-prevent-xcod-sck="" data-utmify-prevent-subids="" strategy="afterInteractive" />;
}
