'use client';
import { useEffect, useRef, useState } from 'react';

/** Carrossel de prints de depoimento: passa sozinho (pausa no toque) e aceita arrastar. */
export default function Carrossel({ imagens }: { imagens: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const pausa = useRef(0);
  useEffect(() => {
    const t = setInterval(() => {
      if (Date.now() < pausa.current || !ref.current) return;
      const el = ref.current;
      const prox = (Math.round(el.scrollLeft / (el.firstElementChild as HTMLElement).offsetWidth) + 1) % imagens.length;
      el.scrollTo({ left: prox * (el.firstElementChild as HTMLElement).offsetWidth, behavior: 'smooth' });
    }, 2600);
    return () => clearInterval(t);
  }, [imagens.length]);
  return (
    <div>
      <div
        ref={ref}
        onPointerDown={() => (pausa.current = Date.now() + 6000)}
        onScroll={(e) => { const el = e.currentTarget; setI(Math.round(el.scrollLeft / (el.firstElementChild as HTMLElement).offsetWidth)); }}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {imagens.map((s, k) => (
          <div key={s} className="w-[78%] shrink-0 snap-center px-2 sm:w-[60%]">
            <img src={s} alt={`Depoimento ${k + 1}`} className="w-full rounded-2xl shadow-lg ring-1 ring-black/5" loading={k < 2 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {imagens.map((s, k) => (<span key={s} className={`h-2 rounded-full transition-all ${k === i ? 'w-5 bg-teal' : 'w-2 bg-navy/20'}`} />))}
      </div>
    </div>
  );
}
