const PERGUNTAS = [
  ['Meu filho vai conseguir brincar sozinho?', 'Quando ele já entende a tarefa, segue as pistas e confere o resultado no próprio ritmo. Para quem ainda não lê, você lê a pergunta e ele resolve pelas imagens.'],
  ['Ele ainda não sabe ler. Vai aproveitar?', 'Sim. O nível Aprendiz (4 e 5 anos) usa símbolos, figuras grandes e poucas alternativas. Ele aponta ou circula a resposta.'],
  ['Preciso de impressora em casa?', 'Os arquivos são PDF para imprimir em A4, em casa ou na papelaria, só a folha que for usar. Não há envio físico.'],
  ['Tenho que montar o jogo ou esconder pistas?', 'Não. Nos 300 casos, as pistas já estão na página. É imprimir e entregar.'],
  ['Como recebo?', 'Na hora em que o pagamento é aprovado, chega no seu e-mail um link com todos os arquivos para baixar.'],
  ['O que acontece depois dos 30 dias do básico?', 'O prazo de 30 dias é para baixar. Os arquivos que você salvou continuam seus. No completo, o download fica disponível para sempre.'],
  ['E se eu não gostar?', 'Você tem 7 dias de garantia. Se achar que não valeu, devolvemos 100% do valor.'],
];
export default function Faq() {
  return (
    <div className="space-y-2">
      {PERGUNTAS.map(([p, r]) => (
        <details key={p} className="group rounded-2xl bg-creme p-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-titulo text-[17px] font-semibold">{p}<span className="text-teal transition group-open:rotate-45">＋</span></summary>
          <p className="mt-2 text-[15px] text-navy/80">{r}</p>
        </details>
      ))}
    </div>
  );
}
