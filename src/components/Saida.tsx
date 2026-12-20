'use client';
import { useEffect, useState } from 'react';
import { checkout, precos } from '@/config/oferta';

const KEY = 'pd_saida';

/** Pop-up de saída: no computador, quando o mouse vai para fechar a aba; no celular, no botão voltar. Aparece 1 vez. */
export default function Saida() {
  const [aberto, setAberto] = useState(false);
  const [voltar, setVoltar] = useState(false);

  useEffect(() => {
    let visto = false;
    try { visto = sessionStorage.getItem(KEY) === '1'; } catch {}
    if (visto) return;
    const abrir = () => {
      if (visto) return;
      visto = true;
      try { sessionStorage.setItem(KEY, '1'); } catch {}
      setAberto(true);
    };
    // celular: segura o primeiro "voltar"
    const t = setTimeout(() => { try { history.pushState({ pdSaida: 1 }, '', location.href); } catch {} }, 1500);
    const onPop = () => { if (!visto) { setVoltar(true); abrir(); } };
    const onOut = (e: MouseEvent) => { if (e.clientY <= 0 && !e.relatedTarget) abrir(); };
    window.addEventListener('popstate', onPop);
    document.addEventListener('mouseout', onOut);
    return () => { clearTimeout(t); window.removeEventListener('popstate', onPop); document.removeEventListener('mouseout', onOut); };
  }, []);

  if (!aberto) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/80 px-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-[390px] rounded-3xl bg-creme p-6 text-center shadow-2xl">
        <button onClick={() => setAberto(false)} aria-label="Fechar" className="absolute right-3 top-3 h-8 w-8 rounded-full text-[20px] text-navy/50">×</button>
        <p className="text-[40px] leading-none">🔎</p>
        <h2 className="mt-2 text-[24px] font-bold leading-tight">Espera! Daqui a pouco ele vai pedir o celular de novo.</h2>
        <p className="mt-2 text-[15px] text-navy/80">E você vai ter o que entregar no lugar? São <b>300 mistérios prontos para imprimir</b>, separados por idade, por menos que um lanche.</p>
        <img src="/img/combo.webp" alt="Kit completo Pequenos Detetives" className="mx-auto mt-3 w-[85%]" />
        <p className="mt-2 text-[14px] text-navy/70">Este preço é só desta página. Se sair, ele pode não estar aqui depois.</p>
        <a href={checkout.completo} className="btn-cta pulso mt-4">Quero o kit completo por R$ {precos.completo}</a>
        <a href={checkout.basico} className="mt-3 block text-[15px] font-bold text-teal underline">Prefiro só os 300 mistérios por R$ {precos.basico}</a>
        <button onClick={() => { setAberto(false); if (voltar) history.back(); }} className="mt-3 text-[13px] text-navy/50 underline">Não, vou continuar sem</button>
      </div>
    </div>
  );
}
