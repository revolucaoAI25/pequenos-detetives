'use client';
import { useState } from 'react';

const BUMPS = [['combo', 'Combo dos 3'], ['sos', 'SOS Sem Tela'], ['cientistas', 'Pequenos Cientistas'], ['tesouro', 'Caça ao Tesouro']];

export default function Admin() {
  const [f, setF] = useState({ senha: '', email: '', nome: '', plano: 'completo', data: '', bumps: [] as string[] });
  const [res, setRes] = useState<{ link?: string; envio?: string; erro?: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const go = async (enviar: boolean) => {
    setBusy(true); setRes(null);
    const r = await fetch('/api/admin', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...f, enviar }) });
    setRes(await r.json()); setBusy(false);
  };
  const inp = 'w-full rounded-xl border border-navy/20 bg-white px-3 py-2.5';
  return (
    <main className="mx-auto max-w-[480px] px-4 py-10">
      <h1 className="text-[24px] font-bold">Painel · Pequenos Detetives</h1>
      <p className="mt-1 text-[14px] text-navy/60">Gere o link de acesso de um cliente ou reenvie o e-mail.</p>
      <div className="mt-6 space-y-3">
        <input className={inp} type="password" placeholder="Senha do painel" value={f.senha} onChange={(e) => setF({ ...f, senha: e.target.value })} />
        <input className={inp} type="email" placeholder="E-mail do cliente" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input className={inp} placeholder="Nome (opcional)" value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} />
        <div className="flex gap-2">
          {['completo', 'basico'].map((p) => (<button key={p} onClick={() => setF({ ...f, plano: p })} className={`flex-1 rounded-xl py-2.5 font-bold ${f.plano === p ? 'bg-teal text-white' : 'bg-white ring-1 ring-navy/20'}`}>{p === 'completo' ? 'Completo' : 'Básico'}</button>))}
        </div>
        {f.plano === 'basico' && <label className="block text-[14px]">Data da compra (conta os 30 dias)<input className={inp} type="date" value={f.data} onChange={(e) => setF({ ...f, data: e.target.value })} /></label>}
        <div className="grid grid-cols-2 gap-2 text-[14px]">
          {BUMPS.map(([id, n]) => (<label key={id} className="flex items-center gap-2 rounded-xl bg-white p-2 ring-1 ring-navy/10"><input type="checkbox" checked={f.bumps.includes(id)} onChange={(e) => setF({ ...f, bumps: e.target.checked ? [...f.bumps, id] : f.bumps.filter((x) => x !== id) })} />{n}</label>))}
        </div>
        <div className="flex gap-2">
          <button disabled={busy} onClick={() => go(false)} className="flex-1 rounded-xl bg-navy py-3 font-bold text-white">Gerar link</button>
          <button disabled={busy} onClick={() => go(true)} className="flex-1 rounded-xl bg-verde py-3 font-bold text-white">Gerar e reenviar e-mail</button>
        </div>
      </div>
      {res && (
        <div className="mt-6 rounded-2xl bg-white p-4 text-[14px] shadow-sm">
          {res.erro && <p className="font-bold text-red-600">{res.erro}</p>}
          {res.link && (<><p className="font-bold">Link de acesso:</p><p className="mt-1 break-all text-teal">{res.link}</p><button onClick={() => navigator.clipboard.writeText(res.link!)} className="mt-2 rounded-lg bg-menta/50 px-3 py-1.5 font-bold">Copiar</button></>)}
          {res.envio && <p className="mt-2">{res.envio}</p>}
        </div>
      )}
    </main>
  );
}
