'use client';
import { useEffect, useState } from 'react';

const FATIAS = ['85% OFF', '5% OFF', '25% OFF', '50% OFF', '85% OFF', '5% OFF', '25% OFF', '50% OFF'];
const CORES = ['#007E78', '#FFAC32', '#152947', '#85E3D0', '#007E78', '#FFAC32', '#152947', '#85E3D0'];
const TXT = ['#fff', '#152947', '#fff', '#152947', '#fff', '#152947', '#fff', '#152947'];
const KEY = 'pd_roleta';

/** Roleta de desconto: abre ao entrar, sempre para em 85% OFF e libera a faixa com o cronômetro. */
export default function Roleta() {
  const [estado, setEstado] = useState<'fechada' | 'aberta' | 'girando' | 'ganhou'>('fechada');
  const [ang, setAng] = useState(0);
  const [fim, setFim] = useState(0);
  const [agora, setAgora] = useState(Date.now());

  useEffect(() => {
    let salvo: string | null = null;
    try { salvo = localStorage.getItem(KEY); } catch {}
    if (salvo === 'recusou') return;
    if (salvo) { setFim(Number(salvo)); return; }
    const t = setTimeout(() => setEstado('aberta'), 900);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => { if (!fim) return; const t = setInterval(() => setAgora(Date.now()), 1000); return () => clearInterval(t); }, [fim]);

  const girar = () => {
    if (estado !== 'aberta') return;
    setEstado('girando');
    // fatia 0 (85% OFF) no topo: 5 voltas + pequeno desvio dentro da fatia
    setAng(360 * 5 + (Math.random() * 20 - 10));
    setTimeout(() => setEstado('ganhou'), 4300);
  };
  const resgatar = () => {
    const f = Date.now() + 10 * 60 * 1000;
    try { localStorage.setItem(KEY, String(f)); } catch {}
    setFim(f); setEstado('fechada');
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
  };
  const fechar = () => { try { localStorage.setItem(KEY, 'recusou'); } catch {} setEstado('fechada'); };

  const resta = Math.max(0, fim - agora);
  const mm = String(Math.floor(resta / 60000)).padStart(2, '0');
  const ss = String(Math.floor((resta % 60000) / 1000)).padStart(2, '0');

  return (
    <>
      {fim > 0 && (
        <a href="#oferta" className="sticky top-0 z-40 block bg-verde px-3 py-2 text-center text-[13.5px] font-bold text-white shadow">
          🎉 Desconto de 85% liberado · {resta > 0 ? <>expira em <span className="tabular-nums">{mm}:{ss}</span></> : 'últimas unidades com desconto'}
        </a>
      )}
      {estado !== 'fechada' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 px-4 backdrop-blur-sm">
          <div className="w-full max-w-[380px] rounded-3xl bg-creme p-6 text-center shadow-2xl">
            {estado === 'ganhou' ? (
              <>
                <p className="text-[46px]">🎉</p>
                <h2 className="text-[26px] font-bold leading-tight">Parabéns! Você ganhou <span className="text-verde">85% OFF</span></h2>
                <p className="mt-2 text-[15px] text-navy/75">O desconto já está aplicado nos dois kits e fica reservado por 10 minutos.</p>
                <button onClick={resgatar} className="btn-cta pulso mt-5">RESGATAR MEU DESCONTO</button>
              </>
            ) : (
              <>
                <h2 className="text-[22px] font-bold leading-tight">Você tem <span className="text-teal">1 chance</span>. Gire a roleta para desbloquear seu desconto.</h2>
                <div className="relative mx-auto mt-5 h-[260px] w-[260px]">
                  <div className="absolute left-1/2 top-[-6px] z-10 h-0 w-0 -translate-x-1/2 border-x-[14px] border-t-[24px] border-x-transparent border-t-red-600 drop-shadow" />
                  <svg viewBox="-100 -100 200 200" className="h-full w-full drop-shadow-xl" style={{ transform: `rotate(${ang}deg)`, transition: estado === 'girando' ? 'transform 4.2s cubic-bezier(.17,.67,.12,1)' : 'none' }}>
                    {FATIAS.map((f, i) => {
                      const a0 = ((i * 45 - 22.5 - 90) * Math.PI) / 180, a1 = (((i + 1) * 45 - 22.5 - 90) * Math.PI) / 180;
                      const am = ((i * 45 - 90) * Math.PI) / 180;
                      return (
                        <g key={i}>
                          <path d={`M0 0 L${96 * Math.cos(a0)} ${96 * Math.sin(a0)} A96 96 0 0 1 ${96 * Math.cos(a1)} ${96 * Math.sin(a1)}Z`} fill={CORES[i]} stroke="#FFF8E9" strokeWidth="2" />
                          <text x={62 * Math.cos(am)} y={62 * Math.sin(am)} fill={TXT[i]} fontSize="11" fontWeight="800" fontFamily="Fredoka, sans-serif" textAnchor="middle" dominantBaseline="middle" transform={`rotate(${i * 45} ${62 * Math.cos(am)} ${62 * Math.sin(am)})`}>{f}</text>
                        </g>
                      );
                    })}
                    <circle r="96" fill="none" stroke="#152947" strokeWidth="5" />
                    <circle r="16" fill="#152947" /><text y="1" fontSize="14" textAnchor="middle" dominantBaseline="middle">🔎</text>
                  </svg>
                </div>
                <button onClick={girar} disabled={estado === 'girando'} className="btn-cta mt-5 disabled:opacity-70">{estado === 'girando' ? 'GIRANDO…' : 'GIRAR AGORA'}</button>
                <button onClick={fechar} disabled={estado === 'girando'} className="mt-3 text-[13px] text-navy/55 underline">Não quero o desconto</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
