/* Vektor — uma página para cada serviço: servico.html#sites, #seo, #ia ... */
{
const PAGAMENTO = { q: 'Preciso pagar tudo adiantado?', a: 'Não. O padrão é 50% na aprovação da proposta e 50% na entrega. Em projetos maiores, dá para combinar parcelas mensais.' };
const ESCOPO = { q: 'E se eu precisar de mais alguma coisa depois?', a: 'O que ficar fora do combinado vira um novo pedido, com orçamento separado e aprovado por você antes. Nada de surpresa na conta.' };

const S = {
  sites: {
    nome: 'Sites e landing pages',
    titulo: 'Seu site profissional no ar em até 72 horas.',
    lead: 'Landing pages e sites rápidos, com a cara da sua marca, feitos para aparecer no Google e transformar visita em conversa no WhatsApp.',
    preco: 'a partir de R$ 800', prazo: '48 a 72 horas', dev: 'Landing page em até 72 horas',
    antes: ['Sua empresa só existe no Instagram e depende do algoritmo.', 'Quem procura no Google encontra o concorrente.', 'O cliente não acha preço, endereço nem como falar com você.'],
    depois: ['Um endereço próprio e profissional, com a cara da sua marca.', 'Uma página preparada para aparecer no Google.', 'Um botão de WhatsApp a um toque, em qualquer parte do site.'],
    planos: [
      { n: 'Landing page', p: 'R$ 800', t: 'a partir de, no ar em 48 a 72 horas', d: 'Uma página única, direta ao ponto, para vender um serviço, uma promoção ou um lançamento.' },
      { n: 'Site institucional', p: 'R$ 1.500', t: 'a partir de, no ar em 7 a 10 dias úteis', d: 'Até 5 páginas, como início, serviços, sobre, blog e contato, prontas para o Google.' }
    ],
    inclui: ['Design exclusivo, com a identidade da sua marca', 'Botão de WhatsApp e formulário de contato funcionando', 'Perfeito no celular, no tablet e no computador', 'Preparado para o Google, com relatório de visitas', 'Endereço do site e hospedagem configurados', '30 dias de suporte depois da entrega'],
    ideal: [
      ['Lançamentos e promoções', 'Uma página no ar em até 72 horas para receber contatos enquanto a campanha roda.'],
      ['Prestadores de serviço', 'Clínicas, escritórios, oficinas e estúdios que precisam ser encontrados no Google.'],
      ['Quem só tem Instagram', 'Um endereço próprio, que não depende do algoritmo de ninguém.']
    ],
    extras: [['Manutenção mensal', 'Atualizações, cópia de segurança e acompanhamento do site no ar.', 'R$ 200 por mês'], ['Textos do site', 'Criamos os textos e as chamadas que fazem o cliente entrar em contato.', 'R$ 300'], ['Identidade visual', 'Logo, cores e um guia simples para usar a sua marca.', 'R$ 600']],
    faq: [
      { q: 'Vocês criam os textos e as fotos?', a: 'Os textos e as fotos são enviados por você. Se precisar de ajuda com os textos, dá para incluir o serviço de textos do site.' },
      { q: 'Onde o site fica hospedado?', a: 'Indicamos a melhor opção para o seu caso, muitas vezes gratuita para sites simples, e deixamos tudo configurado. A configuração já está inclusa.' },
      { q: 'Posso pedir alterações durante o projeto?', a: 'Sim. Estão incluídas até 2 rodadas de revisão, e ajustes pequenos de texto, cor ou imagem não têm custo extra.' },
      PAGAMENTO
    ]
  },
  seo: {
    nome: 'SEO e Google',
    titulo: 'Apareça no Google quando o cliente procurar o que você vende.',
    lead: 'Cuidamos do seu site e da sua empresa no Google todo mês, para mais gente encontrar você, entrar no site e chamar no WhatsApp.',
    fim: 'Relatório todo mês', fimTxt: 'Seguimos cuidando todo mês e mostramos no relatório quantas pessoas chegaram até você.',
    ficha: [['Investimento', 'plano mensal'], ['Primeiro passo', 'diagnóstico do seu site'], ['Acompanhamento', 'todo mês'], ['Relatório', 'mensal, sem tecniquês'], ['Orçamento', 'em até 4 horas']],
    antes: ['Quem procura o seu serviço na região não encontra a sua empresa.', 'O perfil no Google Maps está incompleto ou desatualizado.', 'O site existe, mas quase ninguém chega até ele.'],
    depois: ['Sua empresa subindo nas buscas que trazem cliente de verdade.', 'Perfil no Google Maps completo, com fotos, horários e avaliações.', 'Um relatório por mês mostrando quantas pessoas chegaram até você.'],
    inclui: ['Diagnóstico de como a sua empresa aparece hoje no Google', 'Ajustes no site para o Google entender o que você vende', 'Perfil da empresa no Google Maps configurado e cuidado', 'Páginas e textos pensados no que os seus clientes procuram', 'Acompanhamento das posições e das visitas', 'Relatório mensal em português claro'],
    ideal: [
      ['Negócios locais', 'Clínicas, oficinas, restaurantes e lojas que atendem na própria região.'],
      ['Prestadores de serviço', 'Quem depende de ser encontrado na hora em que o cliente precisa.'],
      ['Quem já tem site', 'Um site que existe, mas não traz contato nem venda.']
    ],
    faq: [
      { q: 'Em quanto tempo aparecem os resultados?', a: 'O Google leva um tempo para reconhecer as mudanças. Os primeiros sinais costumam aparecer nos primeiros meses, e o resultado cresce mês a mês. Você acompanha tudo no relatório.' },
      { q: 'Vocês garantem o primeiro lugar no Google?', a: 'Ninguém pode garantir posição no Google, e é bom desconfiar de quem garante. O que garantimos é o trabalho certo todo mês e os números às claras.' },
      { q: 'Preciso ter um site feito pela Vektor?', a: 'Não. Trabalhamos com o site que você já tem ou criamos um novo, se for o caso.' },
      { q: 'Como funciona o pagamento?', a: 'É um plano mensal, com o valor fechado no orçamento antes de começar.' }
    ]
  },
  ia: {
    nome: 'Atendimento com IA',
    titulo: 'Seu WhatsApp respondendo em segundos, a qualquer hora.',
    lead: 'Um atendente com IA que conhece o seu negócio: tira dúvidas, passa preços, agenda horários e chama a sua equipe só quando precisa.',
    preco: 'a partir de R$ 1.500', prazo: 'definido no orçamento',
    antes: ['O cliente manda mensagem à noite e só recebe resposta no dia seguinte.', 'A equipe responde as mesmas perguntas o dia inteiro.', 'Quem demora para responder perde a venda para o concorrente.'],
    depois: ['Resposta em segundos, de madrugada e no fim de semana.', 'Preços, horários e dúvidas comuns respondidos sozinhos.', 'Sua equipe recebe só o cliente pronto para fechar.'],
    inclui: ['Conversa para entender como você atende hoje', 'Atendente treinado com as informações do seu negócio', 'Funciona no WhatsApp da empresa ou no seu site', 'Painel para ver todas as conversas', 'Jeito de falar ajustado à sua marca', 'Treinamento da equipe e 30 dias de suporte'],
    ideal: [
      ['Agendamentos', 'Clínicas, salões e estúdios que passam o dia marcando e remarcando horário.'],
      ['Orçamentos', 'O atendente pega os dados do cliente e entrega o pedido organizado para a equipe.'],
      ['WhatsApp lotado', 'Quando as mensagens chegam mais rápido do que a equipe consegue responder.']
    ],
    calc: true,
    faq: [
      { q: 'Quanto custa manter o atendente funcionando?', a: 'Depende de quantas conversas ele atende por mês. A calculadora da Vektor mostra esse custo linha por linha, antes de você contratar.' },
      { q: 'E se ele não souber responder?', a: 'Definimos juntos o que ele pode responder e em que momento passa a conversa para uma pessoa da sua equipe. Tudo fica registrado no painel.' },
      { q: 'Funciona no número de WhatsApp da empresa?', a: 'Sim, ele atende no número da sua empresa. No orçamento explicamos as opções e o custo de cada uma.' },
      PAGAMENTO
    ]
  },
  automacao: {
    nome: 'Automação de processos',
    titulo: 'Tire o trabalho repetido das mãos da sua equipe.',
    lead: 'Orçamentos, confirmações, lembretes, cobranças e relatórios que se fazem sozinhos, com um aviso quando algo precisar de você.',
    preco: 'a partir de R$ 500', prazo: 'definido no orçamento',
    antes: ['Alguém passa horas copiando dados de um lugar para o outro.', 'Cobrança e lembrete dependem da memória de alguém.', 'O relatório do mês só sai depois de um dia inteiro de planilha.'],
    depois: ['Os dados passam de um lugar para o outro sozinhos.', 'Lembretes e cobranças saem no dia certo, todo mês.', 'O relatório está pronto quando você abre o computador.'],
    inclui: ['Conversa para entender o processo como ele é hoje', 'Desenho do processo novo, aprovado por você', 'Avisos automáticos por WhatsApp ou e-mail', 'Formulários ligados às suas planilhas e sistemas', 'Passo a passo por escrito do que foi automatizado', 'Treinamento da equipe'],
    ideal: [
      ['Atendimento e vendas', 'Orçamento enviado na hora, retorno ao cliente e lembrete de pagamento sem depender de ninguém lembrar.'],
      ['Financeiro', 'Cobranças, conferências e planilhas que se atualizam sozinhas.'],
      ['Dia a dia da operação', 'Pedidos, agendas e confirmações andando entre a equipe e o cliente.']
    ],
    faq: [
      { q: 'Que tipo de tarefa dá para automatizar?', a: 'Quase toda tarefa repetida que segue uma regra: copiar dados, mandar mensagens, gerar documentos, atualizar planilhas e avisar pessoas.' },
      { q: 'Preciso trocar os programas que uso?', a: 'Não. A automação funciona em cima das ferramentas que você já usa.' },
      ESCOPO, PAGAMENTO
    ]
  },
  sistemas: {
    nome: 'Sistemas sob medida',
    titulo: 'Sua empresa inteira num lugar só, no computador e no celular.',
    lead: 'Agenda, pedidos, estoque, clientes e relatórios num sistema feito do jeito que a sua empresa trabalha. Sem caderno e sem planilha perdida.',
    preco: 'sob orçamento', prazo: 'definido no orçamento',
    antes: ['Pedidos anotados no caderno, no papel e em conversa de WhatsApp.', 'Cada pessoa tem a sua planilha, e nenhuma bate com a outra.', 'Para saber como foi o mês, alguém precisa juntar tudo na mão.'],
    depois: ['Todo pedido registrado no mesmo lugar, com histórico.', 'A equipe toda vê a mesma informação, atualizada na hora.', 'Os números do mês na tela, sem montar planilha.'],
    inclui: ['Conversa para entender a rotina da sua empresa', 'Telas pensadas para a sua equipe usar sem dificuldade', 'Acesso com senha e permissão para cada pessoa', 'Agenda, cadastros, estoque ou pedidos do seu jeito', 'Relatórios com os números do negócio', 'Treinamento da equipe e 30 dias de suporte'],
    ideal: [
      ['Agendas e reservas', 'Horários, reservas e orçamentos sem conflito de datas.'],
      ['Controles em planilha', 'Estoque, pedidos e cadastros que hoje vivem espalhados em arquivos.'],
      ['Decidir com números', 'Vendas, despesas e clientes do mês num lugar só.']
    ],
    faq: [
      { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema abre no navegador, no computador ou no celular, com usuário e senha.' },
      { q: 'Meus dados ficam seguros?', a: 'Cada pessoa entra com a própria senha e vê só o que pode ver, e os dados têm cópia de segurança.' },
      ESCOPO, PAGAMENTO
    ]
  },
  integracoes: {
    nome: 'Integrações',
    titulo: 'Seus programas trocando informação sozinhos.',
    lead: 'Ligamos loja virtual, sistema de gestão, planilhas, pagamentos e WhatsApp para a informação ir de um lado para o outro sem ninguém digitar a mesma coisa duas vezes.',
    preco: 'sob orçamento', prazo: 'definido no orçamento',
    antes: ['A venda do site precisa ser digitada de novo no sistema.', 'O estoque da loja virtual não bate com o da loja física.', 'Erro de digitação vira cobrança errada e cliente insatisfeito.'],
    depois: ['A venda entra uma vez e aparece em todos os lugares.', 'Estoque, pedidos e notas iguais em todos os programas.', 'Se algo falhar, você é avisado antes do cliente perceber.'],
    inclui: ['Levantamento dos programas que você usa e do que precisa circular', 'Ligação entre loja virtual, sistema de gestão, planilhas e pagamentos', 'Contatos do site e do WhatsApp entrando direto no seu cadastro', 'Nova tentativa automática quando uma informação não chega', 'Aviso na hora se alguma ligação parar', 'Registro por escrito de tudo o que foi ligado'],
    ideal: [
      ['Loja virtual e gestão', 'Pedidos, estoque e notas sincronizados, sem exportar planilha.'],
      ['Vendas e cadastro de clientes', 'Todo contato do site, do WhatsApp ou de formulário entrando direto no cadastro.'],
      ['Empresas crescendo', 'Quando a equipe passa mais tempo copiando dados do que atendendo.']
    ],
    faq: [
      { q: 'Dá para ligar o programa que eu já uso?', a: 'Na maioria dos casos, sim. Confirmamos isso na conversa inicial, antes de você receber o orçamento.' },
      { q: 'E se uma integração parar?', a: 'Ela tenta de novo sozinha e, se não resolver, avisa na hora para o problema ser corrigido antes de afetar o cliente.' },
      { q: 'Qual a experiência de vocês?', a: 'São mais de 10 anos integrando sistemas em grandes empresas, onde nada pode parar. Levamos esse mesmo cuidado para empresas de todos os tamanhos.' },
      PAGAMENTO
    ]
  },
  digitalizacao: {
    nome: 'Digitalização de documentos',
    titulo: 'Fichas, laudos e formulários que se preenchem sozinhos.',
    lead: 'Tiramos a sua empresa do papel e das planilhas soltas: documentos preenchidos automaticamente com os dados que você já tem, organizados e fáceis de achar.',
    preco: 'sob orçamento', prazo: 'definido no orçamento',
    antes: ['Laudos e relatórios digitados um a um, com risco de erro.', 'Fichas em papel guardadas em pastas que ninguém encontra.', 'O mesmo dado do cliente escrito em três documentos diferentes.'],
    depois: ['O documento sai pronto, com os dados certos, em segundos.', 'Tudo guardado no digital, com busca e histórico.', 'O dado é digitado uma vez e aparece em todos os documentos.'],
    inclui: ['Levantamento dos documentos e fichas que você usa hoje', 'Modelos digitais no padrão da sua empresa', 'Preenchimento automático de laudos, fichas e relatórios', 'Formulários no celular no lugar do papel', 'Passagem para o digital do que você já tem registrado', 'Treinamento da equipe'],
    ideal: [
      ['Laudos e relatórios', 'Empresas que emitem o mesmo tipo de documento todos os dias.'],
      ['Fichas em papel', 'Clientes, pacientes, alunos ou pedidos que hoje vivem em pastas.'],
      ['Aprovações que travam', 'Pedidos e assinaturas que dependem de alguém estar no escritório.']
    ],
    faq: [
      { q: 'Meus documentos têm um modelo próprio. Dá para manter?', a: 'Sim. O documento sai no seu modelo, com o seu logo e a sua formatação, e cada dado vai para o lugar certo.' },
      { q: 'Vou perder o que já tenho registrado?', a: 'Não. Passamos para o digital o que você já tem nas planilhas e, quando possível, os registros em papel.' },
      { q: 'A equipe vai conseguir usar?', a: 'As telas são pensadas a partir da rotina da equipe, e o treinamento está incluso.' },
      PAGAMENTO
    ]
  }
};
const ORDEM = ['sites', 'seo', 'sistemas', 'integracoes', 'digitalizacao', 'automacao', 'ia'];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = document.getElementById('app');
const WA_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';

function render(id) {
  const s = S[id];
  const msg = esc(`Olá! Vim pelo site da Vektor e quero um orçamento de ${s.nome}.`);
  const ficha = s.ficha || [['Investimento', s.preco], ['Prazo', s.prazo], ['Orçamento', 'em até 4 horas'], ['Suporte', '30 dias após a entrega'], ['Pagamento', '50% no início, 50% na entrega']];
  document.title = `${s.nome} · Vektor`;
  document.getElementById('navcta').dataset.wa = `Olá! Vim pelo site da Vektor e quero um orçamento de ${s.nome}.`;
  document.querySelector('.wa').dataset.wa = `Olá! Vim pelo site da Vektor e quero um orçamento de ${s.nome}.`;

  app.innerHTML = `
<section class="s-hero">
  <div class="txt">
    <p class="crumb"><a href="index.html">Início</a> / <a href="index.html#servicos">Serviços</a> / ${esc(s.nome)}</p>
    <h1>${esc(s.titulo)}</h1>
    <p class="sub">${esc(s.lead)}</p>
    <div class="ctas"><a class="btn b-blue" data-wa="${msg}" href="#">${WA_ICO}Pedir orçamento no WhatsApp</a><a class="btn b-line" href="#incluso">Ver o que está incluso</a></div>
  </div>
  <aside class="sheet">
    <span class="ic" data-ico="${id}"></span>
    <h2>${esc(s.nome)}</h2>
    <dl>${ficha.map(([t, d], i) => `<dt>${esc(t)}</dt><dd${i === 0 ? ' class="price"' : ''}>${esc(d)}</dd>`).join('')}</dl>
    <a class="btn b-white" data-wa="${msg}" href="#">${WA_ICO}Falar no WhatsApp</a>
  </aside>
</section>

<section class="band"><div class="in">
  <h2 style="max-width:20ch">O que muda no dia a dia da sua empresa.</h2>
  <div class="ba" data-go>
    <div class="before"><h3>Hoje</h3><ul>${s.antes.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="after"><h3>Com a Vektor</h3><ul>${s.depois.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
  </div>
</div></section>

${s.planos ? `<section class="band" style="padding-top:0"><div class="in">
  <h2>Escolha o formato.</h2>
  <div class="plans">${s.planos.map(p => `<div class="plan"><h3>${esc(p.n)}</h3><p class="p">${esc(p.p)}</p><p class="t">${esc(p.t)}</p><p>${esc(p.d)}</p></div>`).join('')}</div>
</div></section>` : ''}

<section class="band black" id="incluso"><div class="in">
  <h2>O que está incluso.</h2>
  <ul class="incl">${s.inclui.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
</div></section>

<section class="band"><div class="in">
  <h2>Para quem é.</h2>
  <div class="uses">${s.ideal.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
</div></section>

<section class="band black"><div class="in">
  <h2>Na prática.</h2>
  <p class="sub">Projetos da Vektor com este serviço.</p>
  <div class="projs" data-proj="${id}" data-go style="margin-top:40px"></div>
</div></section>

${s.extras ? `<section class="band"><div class="in">
  <h2>Quer o pacote completo?</h2>
  <p class="sub">Serviços que você pode somar ao seu site.</p>
  <div class="plans">${s.extras.map(([n, d, p]) => `<div class="plan"><h3>${esc(n)}</h3><p class="p">${esc(p)}</p><p>${esc(d)}</p></div>`).join('')}</div>
</div></section>` : ''}

${s.calc ? `<section class="band" style="padding-top:0"><div class="in">
  <div class="calc">
    <div><h2>Quanto custa manter um atendente com IA?</h2><p class="sub">Veja o custo mensal linha por linha, antes de contratar.</p></div>
    <a class="btn b-white" href="https://calculadora.vektordev.com.br/" target="_blank" rel="noopener">Abrir a calculadora</a>
  </div>
</div></section>` : ''}

<section class="band black"><div class="in">
  <h2>Como funciona.</h2>
  <p class="sub">Quatro passos, sem burocracia.</p>
  <div class="route">
    <svg aria-hidden="true"></svg>
    <ol>
      <li><h3>Conversa</h3><b class="when">Hoje mesmo</b><p>Você conta pelo WhatsApp o que precisa, do seu jeito, sem termos técnicos.</p></li>
      <li><h3>Orçamento</h3><b class="when">Em até 4 horas</b><p>Você recebe o que será feito, o prazo e o preço fechado.</p></li>
      <li><h3>Desenvolvimento</h3><b class="when">${esc(s.dev || 'Prazo fechado no orçamento')}</b><p>Você acompanha o andamento e aprova cada parte antes de ir ao ar.</p></li>
      <li><h3>${esc(s.fim ? 'Acompanhamento' : 'Entrega e suporte')}</h3><b class="when">${esc(s.fim || '30 dias de suporte')}</b><p>${esc(s.fimTxt || 'Colocamos no ar, ensinamos a usar e seguimos junto depois da entrega.')}</p></li>
    </ol>
  </div>
</div></section>

<section class="band"><div class="in faq-wrap">
  <div>
    <h2>Perguntas sobre ${esc(/^[A-Z][a-zà-ú]/.test(s.nome) ? s.nome.charAt(0).toLowerCase() + s.nome.slice(1) : s.nome)}.</h2>
    <p class="sub">Ficou alguma dúvida? Chama no WhatsApp que a gente responde.</p>
    <div class="ctas"><a class="btn b-blue" data-wa="${msg}" href="#">${WA_ICO}Tirar dúvida no WhatsApp</a></div>
  </div>
  <div class="faq">${s.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
</div></section>

<section class="band" style="padding-top:0"><div class="in">
  <h2>Outros serviços.</h2>
  <p class="sub">Tudo se conecta: comece por um e some os outros quando fizer sentido.</p>
  <ul class="others">${ORDEM.filter(k => k !== id).map(k => `<li><a href="#${k}"><i data-ico="${k}"></i>${esc(S[k].nome)}</a></li>`).join('')}</ul>
</div></section>

<section class="band blue final" id="contato">
  <div class="in wrap">
    <div>
      <h2>Vamos colocar isso para funcionar na sua empresa?</h2>
      <p class="sub">Conte o que você precisa e receba um orçamento em até 4 horas, com preço fechado e sem compromisso.</p>
      <div class="ctas"><a class="btn b-white" data-wa="${msg}" href="#">${WA_ICO}Chamar no WhatsApp</a></div>
    </div>
    <svg class="mark" viewBox="0 0 26 26" aria-hidden="true"><rect x=".75" y=".75" width="24.5" height="24.5" rx="4"/><path d="M6 18L10.5 8.5L15 14L18.5 8.5"/><circle cx="18.5" cy="8.5" r="1.6"/></svg>
  </div>
</section>`;
}

/* O endereço escolhe o serviço; links internos (#incluso, #contato) só rolam a página */
let atual = '';
function trocar() {
  const h = location.hash.slice(1);
  const id = S[h] ? h : (atual || 'sites');
  if (id === atual) return false;
  atual = id;
  render(id);
  return true;
}
trocar();
addEventListener('hashchange', () => {
  if (!trocar()) return;
  scrollTo({ top: 0, behavior: 'instant' });
  const { fillProj, fillIcons, fillWa, initRoutes } = window.VK;
  fillProj(app); fillIcons(app); fillWa(); initRoutes(app);
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || S[a.getAttribute('href').slice(1)]) return;
  const alvo = document.getElementById(a.getAttribute('href').slice(1));
  if (alvo) { e.preventDefault(); alvo.scrollIntoView({ behavior: 'smooth' }); }
});
}
