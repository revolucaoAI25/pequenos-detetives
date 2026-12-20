import { createHmac, timingSafeEqual } from 'crypto';
import { ARQUIVOS, BUMPS, DIAS_BASICO, bumpsLiberados, type Arquivo, type Plano } from '@/config/entrega';
import { marca } from '@/config/oferta';

/** Dados do acesso, assinados no link (não precisa de banco). d = data da compra (ms). */
/** x = link só dos extras (order bump), sem o kit principal. */
export type Acesso = { e: string; n?: string; o?: string; p: Plano; d: number; b?: string[]; x?: 1 };

const segredo = () => {
  const s = process.env.ENTREGA_SECRET;
  if (!s) throw new Error('ENTREGA_SECRET não configurado');
  return s;
};
const b64 = (s: string) => Buffer.from(s).toString('base64url');
const assinar = (s: string) => createHmac('sha256', segredo()).update(s).digest('base64url');

export function criarToken(a: Acesso): string {
  const corpo = b64(JSON.stringify(a));
  return `${corpo}.${assinar(corpo)}`;
}
export function lerToken(t: string | null | undefined): Acesso | null {
  if (!t) return null;
  const [corpo, sig] = t.split('.');
  if (!corpo || !sig) return null;
  const esperado = Buffer.from(assinar(corpo));
  const recebido = Buffer.from(sig);
  if (esperado.length !== recebido.length || !timingSafeEqual(esperado, recebido)) return null;
  try {
    const a = JSON.parse(Buffer.from(corpo, 'base64url').toString()) as Acesso;
    return a && a.e ? a : null;
  } catch {
    return null;
  }
}

/** Fim do prazo de download (só no básico). */
export const expiraEm = (a: Acesso) => (a.p === 'basico' ? a.d + DIAS_BASICO * 864e5 : null);
export const expirado = (a: Acesso) => { const x = expiraEm(a); return x !== null && Date.now() > x; };
/** Extras comprados no checkout não expiram; o prazo de 30 dias vale para o kit básico. */
export const podeBaixar = (a: Acesso, f: Arquivo) => !!f.bump || !expirado(a);

export function arquivosDo(a: Acesso): Arquivo[] {
  const bumps = bumpsLiberados(a.b);
  return ARQUIVOS.filter((f) => (f.bump ? bumps.has(f.bump) : !a.x && (f.plano !== 'completo' || a.p === 'completo')));
}

const base = () => (process.env.ENTREGA_BASE_URL || process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '');
export const linkAcesso = (t: string) => `${base()}/acesso?t=${encodeURIComponent(t)}`;
export const linkArquivo = (id: string, t: string) => `${base()}/api/baixar/${id}?t=${encodeURIComponent(t)}`;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const dataBR = (ms: number) => new Date(ms).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });

function email(a: Acesso, titulo: string, intro: string, arqs: Arquivo[]): string {
  const t = criarToken(a);
  const primeiro = (a.n || '').trim().split(/\s+/)[0] || '';
  const prazo = expiraEm(a);
  return `<!doctype html><html><body style="margin:0;background:#FFF8E9;font-family:Arial,Helvetica,sans-serif;color:#152947">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:22px;padding:30px 26px">
<tr><td align="center" style="font-size:12px;letter-spacing:3px;color:#007E78;font-weight:bold">🔎 PEQUENOS DETETIVES</td></tr>
<tr><td align="center" style="padding-top:14px;font-size:23px;font-weight:bold;line-height:1.3">${primeiro ? `${esc(primeiro)}, ${titulo.charAt(0).toLowerCase()}${titulo.slice(1)}` : titulo}</td></tr>
<tr><td align="center" style="padding-top:8px;font-size:16px;line-height:1.55;color:#3a4a66">${intro}</td></tr>
<tr><td align="center" style="padding:22px 0 8px"><a href="${linkAcesso(t)}" style="background:#16A34A;color:#ffffff;text-decoration:none;font-weight:bold;font-size:17px;padding:15px 28px;border-radius:14px;display:inline-block">Abrir minha área de downloads</a></td></tr>
${arqs.map((f) => `<tr><td style="padding:11px 0;border-bottom:1px solid #F0E8D6"><span style="font-weight:bold;font-size:15px">${esc(f.titulo)}</span><br><span style="font-size:13px;color:#6b7280">${esc(f.desc)}</span><br><a href="${linkArquivo(f.id, t)}" style="color:#007E78;font-size:14px;font-weight:bold">⬇ Baixar PDF</a></td></tr>`).join('')}
<tr><td style="padding-top:18px;font-size:14px;color:#3a4a66;line-height:1.55"><b>Por onde começar:</b> abra o Guia da Família, escolha a idade do seu filho e imprima o Caso 001. Pergunte: “quem ligou a sirene?” 🔎</td></tr>
${prazo && !a.x ? `<tr><td style="padding-top:12px;font-size:13px;color:#b45309;line-height:1.5">Seu plano permite baixar até <b>${dataBR(prazo)}</b>. Salve os PDFs no celular ou no computador: depois disso eles continuam seus.</td></tr>` : `<tr><td style="padding-top:12px;font-size:13px;color:#6b7280">Seu download é vitalício. Guarde este e-mail.</td></tr>`}
${marca.suporte ? `<tr><td style="padding-top:14px;font-size:13px;color:#6b7280">Dúvidas? Responda este e-mail ou escreva para ${esc(marca.suporte)}.</td></tr>` : ''}
</table></td></tr></table></body></html>`;
}

async function enviar(to: string, subject: string, html: string, chave?: string): Promise<{ ok: boolean; erro?: string }> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { ok: false, erro: 'RESEND_API_KEY ou EMAIL_FROM não configurados' };
  const headers: Record<string, string> = { authorization: `Bearer ${key}`, 'content-type': 'application/json' };
  if (chave) headers['Idempotency-Key'] = chave.slice(0, 256);
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers, body: JSON.stringify({ from, to, reply_to: marca.suporte || undefined, subject, html }) });
    if (!r.ok) { const txt = await r.text(); console.error('resend', r.status, txt); return { ok: false, erro: `Resend ${r.status}: ${txt.slice(0, 200)}` }; }
    return { ok: true };
  } catch (e) {
    return { ok: false, erro: String(e) };
  }
}

export function enviarAcesso(a: Acesso, chave?: string) {
  const completo = a.p === 'completo';
  const arqs = arquivosDo({ ...a, b: undefined });
  return enviar(a.e, completo ? 'Seus 300 mistérios + 5 bônus chegaram 🔎' : 'Seus 300 mistérios chegaram 🔎',
    email({ ...a, b: undefined }, 'Seu kit Pequenos Detetives chegou!', completo ? 'Aqui estão os 300 mistérios, o Guia da Família e os 5 bônus do kit completo.' : 'Aqui estão os 300 mistérios e o Guia da Família.', arqs), chave);
}

export function enviarBump(a: Acesso, bumpId: string, chave?: string) {
  const bump = BUMPS.find((b) => b.id === bumpId);
  if (!bump) return Promise.resolve({ ok: false, erro: 'bump desconhecido' });
  const acesso: Acesso = { ...a, b: [bumpId], x: 1 };
  const arqs = arquivosDo(acesso);
  return enviar(a.e, `Seu extra chegou: ${bump.nome} 🎁`, email(acesso, 'Seu material extra chegou!', `<b>${esc(bump.nome)}</b>. O kit principal chega em outro e-mail.`, arqs), chave);
}
