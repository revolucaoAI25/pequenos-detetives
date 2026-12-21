import Carrossel from '@/components/Carrossel';
import Faq from '@/components/Faq';
import Lupa from '@/components/Lupa';
import Roleta from '@/components/Roleta';
import Saida from '@/components/Saida';
import { checkout, marca, precos, prova } from '@/config/oferta';

const Estrelas = ({ n = 5 }: { n?: number }) => <span className="text-laranja tracking-tight">{'★'.repeat(n)}</span>;

function Cta({ children = 'QUERO TIRAR MEU FILHO DA TELA', href = '#oferta', pulso = true }: { children?: React.ReactNode; href?: string; pulso?: boolean }) {
  return (
    <a href={href} className={`btn-cta ${pulso ? 'pulso' : ''}`}>
      {children}
    </a>
  );
}

function Selo({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[13px] font-bold text-teal shadow-sm ring-1 ring-teal/15">{children}</span>;
}

function Secao({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`px-4 py-12 ${className}`}>
      <div className="mx-auto max-w-[520px]">{children}</div>
    </section>
  );
}

const PROVA_SOCIAL = (
  <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 text-[14px] font-semibold text-navy/80">
    <Estrelas /> <b className="text-navy">{prova.nota}</b> ({prova.avaliacoes} avaliações) · +{prova.familias} famílias
  </p>
);

const DEPOIMENTOS = Array.from({ length: 10 }, (_, i) => `/depoimentos/${i + 1}.webp`);

const CATEGORIAS = [
  { img: '/img/p22.webp', t: 'Procure e ache', h: ['Foco', 'Atenção', 'Contagem'], d: 'O inventário do fundo do mar sumiu: ele **conta e circula cada bicho**. Treina o **foco que a tela come**.' },
  { img: '/img/p28.webp', t: 'Quem é o suspeito?', h: ['Lógica', 'Observação'], d: 'Compara detalhes, **elimina quem não combina** e descobre o culpado. **Raciocínio lógico** de detetive de verdade.' },
  { img: '/img/p15.webp', t: 'Códigos e mensagens secretas', h: ['Alfabetização', 'Leitura'], d: 'Cada figura vira uma letra e o bilhete revela a palavra escondida. **Reconhecer letras e formar palavras** com gostinho de missão.' },
  { img: '/img/p148.webp', t: 'Enigmas matemáticos', h: ['Matemática', 'Raciocínio'], d: 'Quanto vale cada raposa? Ele descobre e completa a conta. **Soma e subtração** sem cara de dever de casa.' },
  { img: '/img/p143.webp', t: 'Histórias para ler e resolver', h: ['Interpretação de texto', 'Memória'], d: 'Um relato curto da agência e uma pergunta: qual mala é da Nara? **Interpretação de texto** que dá vontade de fazer.' },
  { img: '/img/p290.webp', t: 'Deduções para os maiores', h: ['Pensamento crítico', 'Dedução'], d: 'Só uma placa diz a verdade. Em qual baú está o diário? **Testar hipóteses** num desafio de 8 a 10 anos que **não fica fácil demais**.' },
];

const BONUS = [
  { img: '/img/b1.webp', n: '01', t: 'Kit do Detetive', d: 'Carteirinha, crachá, passaporte com os 300 casos para marcar e certificados por nível. Ele quer completar o passaporte.' },
  { img: '/img/b2.webp', n: '02', t: 'Arquivo Confidencial dos Dinossauros', d: '30 mistérios pré-históricos para quem é apaixonado por dinossauro.' },
  { img: '/img/b3.webp', n: '03', t: 'Academia de Detetives', d: '50 desafios rápidos de atenção e memória. Ótimo para a espera do almoço.' },
  { img: '/img/b4.webp', n: '04', t: 'Operação Férias Sem Tela', d: '30 missões para os dias longos de férias e as tardes de chuva.' },
  { img: '/img/b5.webp', n: '05', t: 'Livro de Pinturas Misteriosas', d: '50 desenhos secretos: ele pinta pelos números e descobre o que estava escondido.' },
];

const RECAP = [
  ['300 mistérios e desafios (3 níveis, 13 coleções)', '97,00'],
  ['Índices por idade e por habilidade + gabaritos', '27,00'],
  ['Guia da Família: como começar hoje', '17,00'],
  ['Bônus 1 · Kit do Detetive', '47,00'],
  ['Bônus 2 · Arquivo Confidencial dos Dinossauros', '57,00'],
  ['Bônus 3 · Academia de Detetives', '67,00'],
  ['Bônus 4 · Operação Férias Sem Tela', '57,00'],
  ['Bônus 5 · Livro de Pinturas Misteriosas', '47,00'],
];

function Precos() {
  const itensC = ['Os 300 mistérios: 4 a 5, 6 a 7 e 8 a 10 anos', 'Índices, gabaritos e Guia da Família', 'Compra única, sem mensalidade', 'Chega no seu e-mail na hora', 'Bônus 1 · Kit do Detetive', 'Bônus 2 · Dinossauros (30 casos)', 'Bônus 3 · Academia (50 desafios)', 'Bônus 4 · Férias Sem Tela (30 missões)', 'Bônus 5 · Pinturas Misteriosas (50)'];
  const itensB = ['Os 300 mistérios: 4 a 5, 6 a 7 e 8 a 10 anos', 'Índices, gabaritos e Guia da Família', 'Compra única, sem mensalidade', 'Chega no seu e-mail na hora'];
  return (
    <div className="space-y-6">
      <div className="relative rounded-3xl border-[3px] border-laranja bg-white p-6 shadow-xl">
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-laranja px-4 py-1.5 font-titulo text-[13px] font-bold text-navy">⭐ MAIS ESCOLHIDO · 460 ATIVIDADES</span>
        <h3 className="mt-2 text-center text-[22px] font-bold">Kit completo, com os 5 bônus</h3>
        <img src="/img/combo.webp" alt="Kit completo Pequenos Detetives" className="mx-auto mt-3 w-full max-w-[340px]" loading="lazy" />
        <ul className="mt-4 space-y-2 text-[15px]">
          {itensC.map((i, k) => (
            <li key={i} className="flex gap-2"><span className={k > 3 ? 'text-laranja' : 'text-verde'}>{k > 3 ? '🎁' : '✔'}</span><span className={k > 3 ? 'font-bold' : ''}>{i}</span></li>
          ))}
        </ul>
        <p className="mt-5 text-center text-[15px] text-navy/60">De <s>R$ {precos.deCompleto}</s> por apenas</p>
        <p className="text-center font-titulo text-[52px] font-bold leading-none text-verde">R${precos.completo}</p>
        <p className="mt-1 text-center text-[14px] font-bold text-teal">Download vitalício, sem prazo para acabar</p>
        <div className="mt-4"><Cta href={checkout.completo}>Quero tirar meu filho da tela com o kit completo por R$ {precos.completo}</Cta></div>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-navy/10">
        <h3 className="text-center text-[20px] font-bold">Kit básico Pequenos Detetives</h3>
        <ul className="mt-4 space-y-2 text-[15px]">
          {itensB.map((i) => (<li key={i} className="flex gap-2"><span className="text-verde">✔</span>{i}</li>))}
          <li className="flex gap-2 text-navy/45"><span>✖</span>Sem os 5 bônus (160 atividades a menos)</li>
        </ul>
        <p className="mt-5 text-center text-[15px] text-navy/60">De <s>R$ {precos.deBasico}</s> por apenas</p>
        <p className="text-center font-titulo text-[44px] font-bold leading-none text-navy">R${precos.basico}</p>
        <p className="mt-1 text-center text-[14px] font-bold text-navy/60">30 dias para baixar os arquivos</p>
        <a href={checkout.basico} className="mt-4 block rounded-2xl border-2 border-verde px-4 py-3.5 text-center font-titulo text-[16px] font-semibold text-verde">Quero começar hoje com os 300 mistérios por R$ {precos.basico}</a>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-[12px] font-bold leading-tight text-navy/70">
        <div className="rounded-2xl bg-white p-3 shadow-sm">🔒<br />Compra<br />segura</div>
        <div className="rounded-2xl bg-white p-3 shadow-sm">🛡️<br />Garantia<br />de 7 dias</div>
        <div className="rounded-2xl bg-white p-3 shadow-sm">📩<br />Acesso<br />imediato</div>
      </div>
      <p className="text-center text-[15px] text-navy/80">Se em 7 dias você achar que não valeu, me escreve que eu devolvo o seu dinheiro. Simples assim.</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* Faixa */}
      <Roleta />
      <Saida />

      {/* 1. Hero */}
      <Secao className="pt-6 pb-10">
        <div className="flex justify-center"><Lupa /></div>
        <h1 className="mt-5 text-center text-[28px] font-bold leading-[1.12] sm:text-[32px]">
          <span className="text-teal">300 mistérios</span> para imprimir, separados por idade e prontos para a próxima vez que ele pedir o celular.
        </h1>
        <p className="mt-3 text-center text-[17px] text-navy/80">Sem você ter que inventar nada. As pistas já estão na folha: é só imprimir e perguntar <b>“quem ligou a sirene?”</b></p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Selo>⏱ Pronto em minutos</Selo><Selo>👧 De 4 a 10 anos</Selo><Selo>📩 Chega no e-mail</Selo>
        </div>
        <img src="/img/hero.webp" alt="Capa do Pequenos Detetives com páginas de dentro: suspeitos, labirinto, contas e enigmas" width={990} height={796} className="mx-auto mt-6 h-auto w-full max-w-[460px]" fetchPriority="high" />
        {PROVA_SOCIAL}
        <div className="mt-5"><Cta /></div>
      </Secao>

      {/* 2. Depoimentos */}
      <Secao className="bg-white">
        <p className="text-center text-[14px] font-bold uppercase tracking-wider text-teal">Veja quem já usa o Pequenos Detetives</p>
        <h2 className="mt-2 text-center text-[26px] font-bold leading-tight">Mais de {prova.familias} famílias já trocaram a tela por um mistério.</h2>
        <div className="mt-6"><Carrossel imagens={DEPOIMENTOS} /></div>
      </Secao>

      {/* 3. Professores */}
      <Secao>
        <h2 className="text-center text-[24px] font-bold leading-tight">Professores e psicopedagogos também usam na sala de aula e no consultório</h2>
        <p className="mt-3 text-center text-[16px] text-navy/80">Cada caso trabalha uma habilidade (atenção, leitura, lógica, contagem) dentro de uma história. A criança pratica sem perceber que está estudando.</p>
        <img src="/fotos/sala.webp" alt="Atividade Pequenos Detetives em sala de aula" className="mt-5 w-full rounded-3xl bg-menta/40 object-cover shadow-lg aspect-[4/3]" loading="lazy" />
      </Secao>

      {/* 4. Dor */}
      <Secao className="bg-navy text-white">
        <h2 className="text-center text-[30px] font-bold">Eu sei...</h2>
        <p className="mt-3 text-center text-[19px] leading-snug">Você quer seu filho longe da tela, mas <b className="text-laranja">trava na hora de saber o que colocar no lugar</b>, não é mesmo?</p>
        <p className="mt-5 text-center text-[16px] text-white/85">Era só mais um vídeo. Quando você viu, já foi a tarde inteira. Você pede o celular de volta e começa a negociação. A brincadeira que você salvou pede um monte de material que não tem em casa. E você acaba cedendo de novo.</p>
        <p className="mt-6 text-center text-[16px]">Por isso, toda vez você pensa:</p>
        <div className="mx-auto mt-3 max-w-[400px] rounded-3xl bg-white p-5 text-center font-titulo text-[20px] font-semibold leading-snug text-navy shadow-xl">
          “Ele já pediu o celular três vezes hoje e eu não sei mais o que inventar…” 😩
        </div>
        <p className="mt-7 text-center text-[18px] leading-snug">Isso só acontece porque você <b className="text-menta">não tem uma brincadeira pronta, separada por idade, para entregar na hora.</b></p>
        <p className="mt-6 text-center font-titulo text-[22px] font-bold text-laranja">É por isso que você precisa do Pequenos Detetives</p>
        <div className="mt-5"><Cta /></div>
      </Secao>

      {/* 5. Demonstração */}
      <Secao>
        <h2 className="text-center text-[26px] font-bold leading-tight">Este é o modelo que vai tirar seu filho da tela todos os dias</h2>
        <p className="mt-3 text-center text-[16px] text-navy/80">Antes de dizer “acabou o celular”, você entrega uma folha e pergunta. As pistas estão ali. Você não inventa a história e não precisa dar a resposta.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {[['/img/caso7.webp', '2 antenas, 1 estrela e 3 botões… foi o Tico!'], ['/img/p118.webp', 'Fez as contas e achou o bilhete falso.'], ['/img/p183.webp', 'Achou a saída sem atravessar parede.'], ['/img/p216.webp', 'Contou cada bicho do fundo do mar.']].map(([s, t]) => (
            <figure key={s} className="rounded-2xl bg-white p-2 shadow-md">
              <img src={s} alt={t} className="w-full rounded-xl" loading="lazy" />
              <figcaption className="px-1 pt-2 text-[13px] font-bold leading-snug text-teal">✔ {t}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-5 text-center text-[16px] font-semibold">Ele tenta, elimina, descobre e quer o próximo. 🔎</p>
      </Secao>

      {/* 5b. Em casa */}
      <Secao className="bg-creme pt-0">
        <h2 className="text-center text-[24px] font-bold leading-tight">Lupa na mão, chapéu na cabeça e nenhuma tela por perto</h2>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <img src="/img/casa1.webp" alt="Criança olhando pela lupa de detetive" width={600} height={1067} className="row-span-2 h-full w-full rounded-2xl object-cover shadow-md" loading="lazy" decoding="async" />
          <img src="/img/casa2.webp" alt="Criança fantasiada de detetive resolvendo um caso na mesa" width={600} height={750} className="w-full rounded-2xl object-cover shadow-md" loading="lazy" decoding="async" />
          <img src="/img/casa3.webp" alt="Mãe e filho com lupas resolvendo um mistério juntos" width={600} height={750} className="w-full rounded-2xl object-cover shadow-md" loading="lazy" decoding="async" />
        </div>
        <p className="mt-4 text-center text-[16px] font-semibold">Vira a brincadeira favorita da casa, e ele ainda treina atenção, leitura e raciocínio.</p>
      </Secao>

      {/* 6. 4 passos */}
      <Secao className="bg-teal text-white">
        <p className="mx-auto w-fit rounded-full bg-laranja px-4 py-1.5 text-center font-titulo text-[14px] font-bold text-navy">Do pagamento ao primeiro caso em 10 minutos</p>
        <h2 className="mt-4 text-center text-[26px] font-bold">Esses são os 4 passos</h2>
        <ol className="mt-6 space-y-3">
          {[['📩', 'Você recebe o link no e-mail', 'Na hora em que o pagamento é aprovado.'], ['👧', 'Escolhe a idade', 'Aprendiz, Júnior ou Especial. O índice já mostra por onde começar.'], ['🖨️', 'Imprime um caso', 'Em casa ou na papelaria, só a folha que for usar.'], ['✅', 'Ele resolve e confere', 'O gabarito está no final. Ele vê que acertou sozinho.']].map(([i, t, d], k) => (
            <li key={t} className="flex gap-4 rounded-2xl bg-white/10 p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[24px]">{i}</span>
              <div><p className="font-titulo text-[18px] font-bold">{k + 1}. {t}</p><p className="text-[15px] text-white/85">{d}</p></div>
            </li>
          ))}
        </ol>
      </Secao>

      {/* 7. O que recebe */}
      <Secao>
        <h2 className="text-center text-[26px] font-bold leading-tight">Veja tudo que você vai receber no Pequenos Detetives</h2>
        <img src="/img/idades.webp" alt="Os 300 casos divididos por idade" className="mx-auto mt-5 w-full max-w-[380px] rounded-2xl shadow-lg" loading="lazy" />
        <div className="mt-6 space-y-4">
          {CATEGORIAS.map((c) => (
            <div key={c.t} className="flex items-center gap-4 rounded-3xl bg-white p-3 shadow-md">
              <img src={c.img} alt={c.t} className="w-[38%] shrink-0 rounded-xl ring-1 ring-navy/10" loading="lazy" />
              <div className="min-w-0">
                <h3 className="text-[18px] font-bold leading-tight text-teal">{c.t}</h3>
                <div className="mt-1.5 flex flex-wrap gap-1">{c.h.map((x) => (<span key={x} className="rounded-full bg-laranja/25 px-2 py-0.5 text-[11.5px] font-extrabold text-navy">{x}</span>))}</div>
                <p className="mt-1.5 text-[14.5px] leading-snug text-navy/80">{c.d.split('**').map((x, i) => (i % 2 ? <b key={i} className="text-navy">{x}</b> : x))}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-2xl bg-menta/40 p-4 text-center text-[15px]"><b>13 coleções</b> · <b>3 níveis</b> · <b>gabarito de todos os 300 casos</b>. Trabalha <b>atenção, memória, lógica, leitura, escrita e matemática</b> brincando. Tem filhos de idades diferentes? Os 3 níveis vêm em qualquer plano.</p>
        <div className="mt-6"><Cta>QUERO ISSO PARA O MEU FILHO</Cta></div>
      </Secao>

      {/* 8. Bônus */}
      <Secao className="bg-white">
        <p className="mx-auto w-fit rounded-full bg-laranja px-5 py-2 font-titulo text-[22px] font-bold text-navy">E TEM OS BÔNUS 🎁</p>
        <p className="mt-2 text-center text-[16px] font-semibold text-navy/70">Eles vêm no kit completo: +160 atividades</p>
        <div className="mt-6 space-y-3">
          {BONUS.map((b) => (
            <div key={b.n} className="flex items-center gap-4 rounded-3xl bg-creme p-3 shadow-sm ring-1 ring-navy/5">
              <img src={b.img} alt={b.t} width={700} height={990} className="h-auto w-[34%] max-w-[150px] shrink-0 rounded-xl shadow-md" loading="lazy" />
              <div className="min-w-0">
                <p className="font-titulo text-[12px] font-bold tracking-wide text-teal">BÔNUS {b.n}</p>
                <h3 className="text-[18px] font-bold leading-tight">{b.t}</h3>
                <p className="mt-1 text-[14.5px] leading-snug text-navy/80">{b.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Secao>

      {/* 9. Para quem é */}
      <Secao>
        <h2 className="text-center text-[26px] font-bold">Para quem é o Pequenos Detetives</h2>
        <ul className="mt-5 space-y-3 text-[16px]">
          {['Para pai, mãe, avó, professor e psicopedagogo', 'Para quem ouve “me dá o celular?” antes de terminar o café', 'Para quem trabalha o dia todo e quer dar atenção sem precisar inventar brincadeira', 'Para o filho que começa uma atividade e larga pela metade (aqui tem um mistério no final)', 'Para quem tem filhos de idades diferentes: tem caso de 4 a 10 anos', 'Para as férias, a espera do almoço e as tardes de chuva'].map((t) => (
            <li key={t} className="flex gap-3 rounded-2xl bg-white p-3.5 shadow-sm"><span>✅</span>{t}</li>
          ))}
        </ul>
      </Secao>

      {/* 10. Recapitulando */}
      <Secao className="bg-white">
        <h2 className="text-center text-[26px] font-bold">RECAPITULANDO...</h2>
        <p className="mt-2 text-center text-[16px]">Veja tudo o que você vai receber:</p>
        <ul className="mt-5 divide-y divide-dashed divide-navy/15 rounded-3xl bg-creme p-4">
          {RECAP.map(([t, v]) => (<li key={t} className="flex justify-between gap-3 py-2.5 text-[15px]"><span>{t}</span><s className="shrink-0 text-navy/50">R$ {v}</s></li>))}
        </ul>
        <p className="mt-5 text-center text-[19px]">Tudo isso deveria custar <b className="text-red-600">R$ {precos.deCompleto}</b></p>
        <p className="mt-1 text-center text-[15px] text-navy/70">E a garantia de 7 dias, que não tem preço nenhum.</p>
      </Secao>

      {/* 11. Preços */}
      <Secao id="oferta">
        <h2 className="text-center text-[26px] font-bold leading-tight">Agora você tem duas opções: escolha a sua.</h2>
        {PROVA_SOCIAL}
        <div className="mt-8"><Precos /></div>
      </Secao>

      {/* 12. O que muda */}
      <Secao className="bg-white">
        <h2 className="text-center text-[26px] font-bold">Amanhã, quando ele pedir o celular, o que você vai ter à mão?</h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-3xl bg-red-50 p-5 ring-1 ring-red-200">
            <p className="font-titulo text-[18px] font-bold text-red-700">Opção 1: sem o Pequenos Detetives</p>
            <ul className="mt-3 space-y-2 text-[15px]"><li>👉 Outra busca por ideias enquanto o almoço esfria</li><li>👉 Mais uma briga para tirar o celular da mão dele</li><li>👉 Ceder de novo porque você precisa terminar o que estava fazendo</li></ul>
          </div>
          <div className="rounded-3xl bg-green-50 p-5 ring-1 ring-green-200">
            <p className="font-titulo text-[18px] font-bold text-green-700">Opção 2: com o Pequenos Detetives</p>
            <ul className="mt-3 space-y-2 text-[15px]"><li>✅ Dois casos impressos e uma pergunta: “hoje é a senha do cofre ou quem ligou a sirene?”</li><li>✅ Ele resolvendo no ritmo dele, sem você conduzir cada passo</li><li>✅ 300 mistérios para hoje, amanhã e as férias inteiras</li></ul>
          </div>
        </div>
        <div className="mt-6"><Cta>QUERO O PEQUENOS DETETIVES</Cta></div>
      </Secao>

      {/* 13. Criadora */}
      <Secao className="bg-navy text-white">
        <img src="/fotos/julia.webp" alt={marca.autora} className="mx-auto h-36 w-36 rounded-full bg-menta/40 object-cover ring-4 ring-laranja" loading="lazy" />
        <h2 className="mt-4 text-center text-[24px] font-bold">{marca.autora} criou o Pequenos Detetives</h2>
        <div className="mt-4 space-y-3 text-[16px] text-white/85">
          <p>Em sala de aula, eu vi a mesma cena todo ano: a criança que não parava quieta em uma folha de exercício passava meia hora tentando descobrir “quem pegou o lanche”. A diferença não era a atividade. Era o mistério.</p>
          <p>Comecei a levar casos para a turma e as mães passaram a pedir: “Júlia, tem como mandar para casa? Ele só quer saber de celular.” Juntei tudo em um lugar só, separado por idade e com gabarito, para qualquer família usar sem preparar nada.</p>
          <p className="font-semibold text-white">Agora é a sua vez de trocar o próximo vídeo pelo primeiro mistério.</p>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 text-center">
          {[[`+${prova.familias}`, 'famílias usando'], ['300', 'mistérios com gabarito'], [`${prova.nota} ★`, `${prova.avaliacoes} avaliações`]].map(([n, t]) => (
            <div key={t} className="rounded-2xl bg-white/10 p-3"><p className="font-titulo text-[22px] font-bold text-laranja">{n}</p><p className="text-[12px] leading-tight text-white/80">{t}</p></div>
          ))}
        </div>
      </Secao>

      {/* 14. Preços de novo */}
      <Secao>
        <h2 className="text-center text-[24px] font-bold leading-tight">Comece hoje. Troque o próximo vídeo pelo primeiro mistério.</h2>
        <div className="mt-8"><Precos /></div>
      </Secao>

      {/* FAQ */}
      <Secao className="bg-white">
        <h2 className="text-center text-[24px] font-bold">Perguntas frequentes</h2>
        <div className="mt-5"><Faq /></div>
      </Secao>

      <footer className="bg-navy px-4 py-8 text-center text-[13px] text-white/70">
        {marca.suporte && <p>Dúvida? Escreva para <a className="underline" href={`mailto:${marca.suporte}`}>{marca.suporte}</a></p>}
        <p className="mx-auto mt-3 max-w-[480px]">Este site não é afiliado ao Facebook nem a qualquer entidade do Facebook. Produto digital em PDF para impressão, sem envio físico. Os resultados variam de criança para criança.</p>
        <p className="mt-3">© {new Date().getFullYear()} Pequenos Detetives. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
