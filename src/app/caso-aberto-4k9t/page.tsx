import type { Metadata } from 'next';
import Lupa from '@/components/Lupa';
import { marca } from '@/config/oferta';

export const metadata: Metadata = { title: 'Compra confirmada · Pequenos Detetives', robots: { index: false } };

/** Página de obrigado (coloque esta URL na Kiwify). */
export default function Obrigado() {
  return (
    <main className="mx-auto max-w-[520px] px-4 py-12 text-center">
      <div className="flex justify-center"><Lupa /></div>
      <p className="mx-auto mt-6 w-fit rounded-full bg-verde px-4 py-1.5 text-[14px] font-bold text-white">✔ Compra confirmada</p>
      <h1 className="mt-4 text-[28px] font-bold leading-tight">Seu kit já está a caminho do seu e-mail! 🔎</h1>
      <p className="mt-3 text-[16px] text-navy/80">Em até 5 minutos chega um e-mail <b>“Seus 300 mistérios chegaram”</b> com o botão para baixar tudo. Pagou no Pix ou boleto? Ele chega assim que o pagamento for aprovado.</p>
      <ol className="mt-6 space-y-3 text-left">
        {[['📩', 'Abra o e-mail', 'Não achou? Olhe em Promoções, Spam ou Lixo eletrônico.'], ['⬇️', 'Baixe os PDFs', 'Salve no celular ou no computador.'], ['🖨️', 'Imprima o Caso 001', 'E pergunte: “quem ligou a sirene?”']].map(([i, t, d]) => (
          <li key={t} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm"><span className="text-2xl">{i}</span><div><p className="font-titulo text-[17px] font-bold">{t}</p><p className="text-[14px] text-navy/70">{d}</p></div></li>
        ))}
      </ol>
      {marca.suporte && <p className="mt-6 text-[14px] text-navy/70">Não chegou em 15 minutos? Escreva para <b>{marca.suporte}</b> com o e-mail da compra.</p>}
    </main>
  );
}
