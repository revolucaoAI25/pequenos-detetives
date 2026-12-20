import type { Metadata } from 'next';
import Lupa from '@/components/Lupa';
import { marca } from '@/config/oferta';
import { arquivosDo, expiraEm, expirado, lerToken, linkArquivo } from '@/lib/entrega';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Meus downloads · Pequenos Detetives', robots: { index: false } };

export default async function Acesso({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const a = lerToken(t);
  if (!a || !t) {
    return (
      <main className="mx-auto max-w-[520px] px-4 py-16 text-center">
        <div className="flex justify-center"><Lupa /></div>
        <h1 className="mt-6 text-[24px] font-bold">Link inválido</h1>
        <p className="mt-2 text-navy/75">Abra o botão do e-mail que você recebeu depois da compra.{marca.suporte && <> Se não encontrar, escreva para <b>{marca.suporte}</b>.</>}</p>
      </main>
    );
  }
  const arqs = arquivosDo(a);
  const fim = expiraEm(a);
  const venceu = expirado(a);
  const primeiro = (a.n || '').split(' ')[0];
  return (
    <main className="mx-auto max-w-[560px] px-4 py-10">
      <div className="flex justify-center"><Lupa /></div>
      <h1 className="mt-6 text-center text-[26px] font-bold leading-tight">{primeiro ? `${primeiro}, sua` : 'Sua'} central de investigações 🔎</h1>
      {!a.x && (fim ? (
        <p className={`mt-3 rounded-2xl p-3 text-center text-[14px] font-semibold ${venceu ? 'bg-red-50 text-red-700' : 'bg-laranja/20 text-navy'}`}>
          {venceu ? 'O prazo de 30 dias do plano básico para baixar terminou.' : `Plano básico: baixe até ${new Date(fim).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })} e salve os arquivos.`}
        </p>
      ) : <p className="mt-3 text-center text-[14px] font-semibold text-teal">Kit completo · download vitalício</p>)}
      <ul className="mt-6 space-y-3">
        {arqs.map((f) => {
          const bloq = !f.bump && venceu;
          return (
            <li key={f.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
              {f.capa ? <img src={f.capa} alt="" className="h-20 w-14 shrink-0 rounded-md object-cover object-top ring-1 ring-navy/10" /> : <span className="flex h-20 w-14 shrink-0 items-center justify-center rounded-md bg-menta/40 text-2xl">🎁</span>}
              <div className="min-w-0 flex-1"><p className="font-titulo text-[16px] font-bold leading-tight">{f.titulo}</p><p className="text-[13px] text-navy/65">{f.desc}</p></div>
              {bloq ? <span className="text-[12px] font-bold text-red-600">expirado</span> : <a href={linkArquivo(f.id, t)} className="shrink-0 rounded-xl bg-verde px-3 py-2 text-[14px] font-bold text-white">Baixar</a>}
            </li>
          );
        })}
      </ul>
      <p className="mt-6 rounded-2xl bg-menta/30 p-4 text-[14px]"><b>Por onde começar:</b> abra o Guia da Família, escolha a idade e imprima o Caso 001. Pergunte: “quem ligou a sirene?”</p>
      {marca.suporte && <p className="mt-4 text-center text-[13px] text-navy/60">Precisa de ajuda? {marca.suporte}</p>}
    </main>
  );
}
