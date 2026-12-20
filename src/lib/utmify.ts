/** Repassa à Utmify as vendas dos order bumps (a integração Kiwify → Utmify só manda o produto principal). */
export type PedidoUtmify = {
  orderId: string; status: 'paid' | 'refunded' | 'chargedback'; paymentMethod: string;
  createdAt: string | null; approvedAt: string | null; refundedAt: string | null;
  customer: { name: string; email: string; phone: string | null; document: string | null; ip: string | null };
  product: { id: string; name: string; priceInCents: number };
  feeInCents?: number; netInCents?: number; utms: Record<string, unknown>;
};
const metodo = (m: string) => (/pix/i.test(m) ? 'pix' : /boleto|billet/i.test(m) ? 'boleto' : 'credit_card');
const data = (s: string | null) => { if (!s) return null; const d = new Date(s.replace(' ', 'T')); return isNaN(+d) ? null : d.toISOString().replace('T', ' ').slice(0, 19); };

export async function sendUtmifyOrder(p: PedidoUtmify): Promise<true | string> {
  const token = process.env.UTMIFY_API_TOKEN;
  if (!token) return 'UTMIFY_API_TOKEN não configurado';
  const u = p.utms as Record<string, string | undefined>;
  const body = {
    orderId: `${p.orderId}-${p.product.id}`.slice(0, 120), platform: 'Kiwify', paymentMethod: metodo(p.paymentMethod), status: p.status,
    createdAt: data(p.createdAt) || data(new Date().toISOString()), approvedDate: data(p.approvedAt), refundedAt: data(p.refundedAt),
    customer: { ...p.customer, country: 'BR' },
    products: [{ id: p.product.id, name: p.product.name, planId: null, planName: null, quantity: 1, priceInCents: p.product.priceInCents }],
    trackingParameters: { src: u.src ?? null, sck: u.sck ?? null, utm_source: u.utm_source ?? null, utm_campaign: u.utm_campaign ?? null, utm_medium: u.utm_medium ?? null, utm_content: u.utm_content ?? null, utm_term: u.utm_term ?? null },
    commission: { totalPriceInCents: p.product.priceInCents, gatewayFeeInCents: p.feeInCents ?? 0, userCommissionInCents: p.netInCents ?? p.product.priceInCents },
    isTest: process.env.UTMIFY_TEST === '1',
  };
  try {
    const r = await fetch('https://api.utmify.com.br/api-credentials/orders', { method: 'POST', headers: { 'x-api-token': token, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    return r.ok ? true : `Utmify ${r.status}: ${(await r.text()).slice(0, 200)}`;
  } catch (e) {
    return String(e);
  }
}
