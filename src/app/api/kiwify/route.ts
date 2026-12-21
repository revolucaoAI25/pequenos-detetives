import { createHmac, timingSafeEqual } from 'crypto';
import { bumpDoProduto, planoDoProduto } from '@/config/entrega';
import { enviarAcesso, enviarBump } from '@/lib/entrega';
import { sendUtmifyOrder } from '@/lib/utmify';

export const runtime = 'nodejs';

type Obj = Record<string, unknown>;
const obj = (o: Obj, ...k: string[]): Obj => { for (const x of k) if (o[x] && typeof o[x] === 'object') return o[x] as Obj; return {}; };
const str = (o: Obj, ...k: string[]): string => { for (const x of k) if (typeof o[x] === 'string' || typeof o[x] === 'number') return String(o[x]); return ''; };
const centavos = (v: string) => { const n = Number(v); if (!Number.isFinite(n) || !n) return 0; return Number.isInteger(n) && n >= 100 ? n : Math.round(n * 100); };

/** A Kiwify assina o corpo com HMAC-SHA1 do token do webhook (?signature=). Aceita vários tokens separados por vírgula. */
function assinaturaOk(raw: string, sig: string | null): boolean {
  const tokens = (process.env.KIWIFY_WEBHOOK_TOKEN ?? '').split(/[\s,;]+/).filter(Boolean);
  if (!tokens.length) return true;
  if (!sig) return false;
  return tokens.some((t) => {
    const a = Buffer.from(createHmac('sha1', t).update(raw).digest('hex'));
    const b = Buffer.from(sig);
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

/**
 * Webhook da Kiwify (eventos: Compra aprovada, Reembolso, Chargeback).
 * - Produto principal (básico ou completo): e-mail com o kit. A venda chega na Utmify pela integração Kiwify → Utmify.
 * - Order bump (vem como compra à parte): e-mail do extra + venda repassada à Utmify pela API.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  if (!assinaturaOk(raw, new URL(req.url).searchParams.get('signature'))) return Response.json({ error: 'signature' }, { status: 401 });
  let body: Obj;
  try { body = JSON.parse(raw); } catch { return Response.json({ error: 'json' }, { status: 400 }); }
  const o: Obj = body.order && typeof body.order === 'object' ? (body.order as Obj) : body;
  const status = str(o, 'order_status', 'status').toLowerCase();
  const evento = str(o, 'webhook_event_type', 'event').toLowerCase();
  const pedido = str(o, 'order_id', 'id', 'order_ref');
  const cliente = obj(o, 'Customer', 'customer');
  const produto = obj(o, 'Product', 'product');
  const comissoes = obj(o, 'Commissions', 'commissions');
  const email = str(cliente, 'email').trim().toLowerCase();
  const nome = str(cliente, 'full_name', 'first_name', 'name');
  const nomeProduto = str(produto, 'product_name', 'name') || str(o, 'product_name');
  // Valor cobrado deste produto (R$ 7 = básico; R$ 19,90 = completo). Mesma oferta, preços diferentes.
  const valor = centavos(str(comissoes, 'charge_amount', 'product_base_price'));
  const bump = bumpDoProduto(nomeProduto);

  const pago = status === 'paid' || status === 'approved' || evento === 'order_approved';
  const estorno = ['refunded', 'chargedback', 'chargeback'].includes(status) || ['order_refunded', 'chargeback'].includes(evento);
  if (!pago && !estorno) return Response.json({ ok: true, ignorado: status || evento || 'sem status' });
  if (!email) return Response.json({ ok: true, ignorado: 'sem e-mail' });
  if (/@example\.(com|org|net)$/.test(email)) return Response.json({ ok: true, teste: true });
  const log = (s: string) => console.log('kiwify', pedido, nomeProduto || '?', email.replace(/(.{2}).*@/, '$1***@'), s);

  let utmify: true | string = 'não se aplica';
  if (bump) {
    const utms: Obj = {};
    for (const [k, v] of Object.entries(obj(o, 'TrackingParameters', 'tracking_parameters'))) if (v) utms[k] = v;
    utmify = await sendUtmifyOrder({
      orderId: pedido,
      status: estorno ? (status.includes('charge') || evento.includes('charge') ? 'chargedback' : 'refunded') : 'paid',
      paymentMethod: str(o, 'payment_method'),
      createdAt: str(o, 'created_at') || null, approvedAt: str(o, 'approved_date') || null, refundedAt: str(o, 'refunded_at') || null,
      customer: { name: nome, email, phone: str(cliente, 'mobile', 'phone') || null, document: str(cliente, 'CPF', 'cpf', 'cnpj') || null, ip: str(cliente, 'ip') || null },
      product: { id: str(produto, 'product_id', 'id') || pedido, name: nomeProduto || bump.nome, priceInCents: centavos(str(comissoes, 'charge_amount', 'product_base_price')) },
      feeInCents: centavos(str(comissoes, 'kiwify_fee')) || undefined,
      netInCents: centavos(str(comissoes, 'my_commission')) || undefined,
      utms,
    });
  }
  if (estorno) { log(`estorno · Utmify: ${utmify === true ? 'enviado' : utmify}`); return Response.json({ ok: true, estorno: true }); }

  const d = Date.parse(str(o, 'approved_date', 'created_at').replace(' ', 'T')) || Date.now();
  if (bump) {
    const r = await enviarBump({ e: email, n: nome, o: pedido, p: 'basico', d }, bump.id, pedido ? `kiwify-bump-${pedido}` : undefined);
    log(`bump ${bump.id} · e-mail: ${r.ok ? 'enviado' : r.erro} · Utmify: ${utmify === true ? 'enviado' : utmify}`);
    return Response.json({ ok: r.ok, erro: r.erro });
  }
  const p = planoDoProduto(nomeProduto, valor);
  const r = await enviarAcesso({ e: email, n: nome, o: pedido, p, d }, pedido ? `kiwify-${pedido}` : undefined);
  log(`principal ${p} · ${r.ok ? 'e-mail enviado' : r.erro}`);
  return Response.json({ ok: r.ok, erro: r.erro }, { status: r.ok ? 200 : 500 });
}
