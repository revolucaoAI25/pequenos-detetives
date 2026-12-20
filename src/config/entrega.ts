/**
 * O que cada compra libera. Os PDFs ficam em /arquivos (fora do /public) e só saem pela rota /api/baixar,
 * que confere o token. Para trocar um arquivo, substitua o PDF mantendo o nome.
 */
export type Plano = 'completo' | 'basico';
export type Arquivo = { id: string; titulo: string; desc: string; arquivo: string; capa?: string; plano?: Plano; bump?: string };

export const ARQUIVOS: Arquivo[] = [
  { id: 'historias', titulo: '300 Mistérios e Desafios', desc: '13 coleções, 3 níveis (4 a 10 anos)', arquivo: 'Pequenos_Detetives_300_Historias.pdf', capa: '/img/capa.webp' },
  { id: 'guia', titulo: 'Guia da Família', desc: 'Como escolher a primeira aventura', arquivo: '00_Guia_da_Familia.pdf', capa: '/img/guia.webp' },
  { id: 'kit', titulo: 'Bônus 1 · Kit do Detetive', desc: 'Carteirinha, passaporte e certificados', arquivo: '01_Kit_Grandes_Casos.pdf', capa: '/img/b1.webp', plano: 'completo' },
  { id: 'dinos', titulo: 'Bônus 2 · Arquivo Confidencial dos Dinossauros', desc: '30 mistérios pré-históricos', arquivo: '02_Arquivo_dos_Dinossauros.pdf', capa: '/img/b2.webp', plano: 'completo' },
  { id: 'academia', titulo: 'Bônus 3 · Academia de Detetives', desc: '50 desafios de atenção e memória', arquivo: '03_Academia_de_Detetives.pdf', capa: '/img/b3.webp', plano: 'completo' },
  { id: 'ferias', titulo: 'Bônus 4 · Operação Férias Sem Tela', desc: '30 missões para as férias', arquivo: '04_Operacao_Ferias_Sem_Tela.pdf', capa: '/img/b4.webp', plano: 'completo' },
  { id: 'pinturas', titulo: 'Bônus 5 · Livro de Pinturas Misteriosas', desc: '50 desenhos secretos para revelar', arquivo: '05_Pinturas_Misteriosas.pdf', capa: '/img/b5.webp', plano: 'completo' },
  // Order bumps: coloque o PDF em /arquivos com o nome abaixo quando estiver pronto.
  { id: 'sos', titulo: 'SOS Sem Tela', desc: 'Atividades de emergência para a hora da birra', arquivo: 'SOS_Sem_Tela.pdf', bump: 'sos' },
  { id: 'cientistas', titulo: 'Pequenos Cientistas', desc: 'Experimentos com o que tem em casa', arquivo: 'Pequenos_Cientistas.pdf', bump: 'cientistas' },
  { id: 'tesouro', titulo: 'Caça ao Tesouro em Casa', desc: 'Caças prontas com pistas para imprimir', arquivo: 'Caca_ao_Tesouro.pdf', bump: 'tesouro' },
];

/** Bumps: `chaves` são trechos do nome do produto na Kiwify (sem acento, minúsculo). */
export const BUMPS = [
  { id: 'combo', nome: 'Combo dos 3 extras', chaves: ['combo'], inclui: ['sos', 'cientistas', 'tesouro'] },
  { id: 'sos', nome: 'SOS Sem Tela', chaves: ['sos sem tela'], inclui: ['sos'] },
  { id: 'cientistas', nome: 'Pequenos Cientistas', chaves: ['cientista'], inclui: ['cientistas'] },
  { id: 'tesouro', nome: 'Caça ao Tesouro em Casa', chaves: ['tesouro'], inclui: ['tesouro'] },
];

/** Dias de download do plano básico. */
export const DIAS_BASICO = 30;

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const bumpDoProduto = (nome: string) => BUMPS.find((b) => b.chaves.some((c) => norm(nome).includes(c)));
/** Plano do produto principal: "completo" se o nome tiver "complet" ou o valor for maior que R$ 10. */
export const planoDoProduto = (nome: string, centavos: number): Plano =>
  norm(nome).includes('complet') || centavos >= 1000 ? 'completo' : norm(nome).includes('basic') ? 'basico' : centavos && centavos < 1000 ? 'basico' : 'completo';
export const bumpsLiberados = (b: string[] = []) => new Set(b.flatMap((id) => BUMPS.find((x) => x.id === id)?.inclui ?? []));
