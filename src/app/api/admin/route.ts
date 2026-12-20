import { timingSafeEqual } from 'crypto';
import { BUMPS, type Plano } from '@/config/entrega';
import { criarToken, enviarAcesso, enviarBump, linkAcesso, type Acesso } from '@/lib/entrega';

export const runtime = 'nodejs';

const senhaOk = (s: string) => {
  const real = process.env.ADMIN_PASSWORD || '';
  if (!real) return false;
  const a = Buffer.from(s), b = Buffer.from(real);
  return a.length === b.length && timingSafeEqual(a, b);
};

/** Gera o link de acesso de um cliente e, se pedido, reenvia o e-mail. */
export async function POST(req: Request) {
  const j = await req.json().catch(() => ({}));
  if (!senhaOk(String(j.senha || ''))) return Response.json({ erro: 'Senha incorreta' }, { status: 401 });
  const e = String(j.email || '').trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(e)) return Response.json({ erro: 'E-mail inválido' }, { status: 400 });
  const p: Plano = j.plano === 'basico' ? 'basico' : 'completo';
  const d = j.data ? Date.parse(String(j.data)) || Date.now() : Date.now();
  const b = (Array.isArray(j.bumps) ? j.bumps : []).filter((x: string) => BUMPS.some((y) => y.id === x));
  const a: Acesso = { e, n: String(j.nome || ''), p, d, b: b.length ? b : undefined };
  let envio: string | null = null;
  if (j.enviar) {
    const r = await enviarAcesso(a);
    const rb = await Promise.all(b.map((id: string) => enviarBump(a, id)));
    envio = [r, ...rb].every((x) => x.ok) ? 'E-mail enviado' : [r, ...rb].map((x) => x.erro).filter(Boolean).join(' · ');
  }
  return Response.json({ link: linkAcesso(criarToken(a)), envio });
}
