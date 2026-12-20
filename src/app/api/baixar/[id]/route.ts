import { readFile } from 'fs/promises';
import path from 'path';
import { arquivosDo, lerToken, podeBaixar } from '@/lib/entrega';

export const runtime = 'nodejs';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const url = new URL(req.url);
  const a = lerToken(url.searchParams.get('t'));
  if (!a) return new Response('Link inválido. Abra o link do seu e-mail de compra.', { status: 403 });
  const f = arquivosDo(a).find((x) => x.id === id);
  if (!f) return new Response('Este arquivo não faz parte da sua compra.', { status: 404 });
  if (!podeBaixar(a, f)) return Response.redirect(new URL(`/acesso?t=${encodeURIComponent(url.searchParams.get('t')!)}`, url), 302);
  try {
    const buf = await readFile(path.join(process.cwd(), 'arquivos', f.arquivo));
    return new Response(new Uint8Array(buf), {
      headers: { 'content-type': 'application/pdf', 'content-disposition': `attachment; filename="${f.arquivo}"`, 'cache-control': 'private, no-store' },
    });
  } catch {
    return new Response('Arquivo ainda não disponível. Fale com o suporte que enviamos para você.', { status: 404 });
  }
}
