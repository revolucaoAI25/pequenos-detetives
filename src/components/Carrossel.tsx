'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Carrossel de prints de depoimento em loop infinito: passa sozinho (pausa ao tocar) e aceita arrastar.
 * A lista é renderizada 3 vezes; quando a rolagem sai do bloco do meio, ela volta em silêncio para o
 * mesmo print no bloco do meio, então nunca "chega ao fim" nem rebobina.
 */
export default function Carrossel({ imagens }: { imagens: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = imagens.length;
  const [i, setI] = useState(0);
  const pausa = useRef(0);
  const fim = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const passo = () => (ref.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0;
  const centro = (k: number) => {
    const el = ref.current!;
    const item = el.children[k] as HTMLElement;
    return item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2;
  };
  const atual = () => {
    const el = ref.current!;
    const w = passo();
    return w ? Math.round((el.scrollLeft + (el.clientWidth - w) / 2 - (el.children[0] as HTMLElement).offsetLeft) / w) : 0;
  };

  // Começa no bloco do meio.
  useEffect(() => {
    const el = ref.current;
    if (!el || !n) return;
    const ir = () => { el.scrollLeft = centro(n); };
    ir();
    window.addEventListener('resize', ir);
    return () => window.removeEventListener('resize', ir);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => {
      const el = ref.current;
      if (!el || Date.now() < pausa.current || document.hidden) return;
      el.scrollTo({ left: centro(atual() + 1), behavior: 'smooth' });
    }, 2600);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const onScroll = () => {
    const el = ref.current;
    if (!el || !n) return;
    const k = atual();
    setI(((k % n) + n) % n);
    // Quando a rolagem para fora do bloco do meio, reposiciona no print equivalente do meio.
    clearTimeout(fim.current);
    fim.current = setTimeout(() => {
      const k2 = atual();
      if (k2 < n || k2 >= 2 * n) {
        const alvo = n + (((k2 % n) + n) % n);
        el.style.scrollSnapType = 'none';
        el.scrollLeft = centro(alvo);
        requestAnimationFrame(() => { el.style.scrollSnapType = ''; });
      }
    }, 140);
  };

  const lista = [...imagens, ...imagens, ...imagens];
  return (
    <div>
      <div
        ref={ref}
        onPointerDown={() => (pausa.current = Date.now() + 6000)}
        onTouchStart={() => (pausa.current = Date.now() + 6000)}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {lista.map((s, k) => (
          <div key={k} className="w-[78%] shrink-0 snap-center px-2 sm:w-[60%]">
            <img src={s} alt={`Depoimento ${(k % n) + 1}`} className="w-full rounded-2xl shadow-lg ring-1 ring-black/5" loading={k >= n && k < n + 2 ? 'eager' : 'lazy'} decoding="async" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {imagens.map((s, k) => (<span key={s} className={`h-2 rounded-full transition-all ${k === i ? 'w-5 bg-teal' : 'w-2 bg-navy/20'}`} />))}
      </div>
    </div>
  );
}
