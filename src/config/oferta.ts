export const marca = {
  nome: 'Pequenos Detetives',
  autora: 'Professora Júlia Carvalho',
  pagina: 'Infância Sem Telas',
  suporte: process.env.NEXT_PUBLIC_SUPORTE_EMAIL || '',
  site: process.env.NEXT_PUBLIC_SITE_URL || '',
};

/** Links de checkout da Kiwify (um por plano). */
export const checkout = {
  completo: process.env.NEXT_PUBLIC_CHECKOUT_COMPLETO || '#oferta',
  basico: process.env.NEXT_PUBLIC_CHECKOUT_BASICO || '#oferta',
};

export const precos = { completo: '19,90', basico: '7', deCompleto: '416,00', deBasico: '141,00' };

export const prova = { familias: '12.400', avaliacoes: '1.873', nota: '4,9' };
