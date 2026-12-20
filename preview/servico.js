/* Vektor — páginas de serviço (uma por endereço: servico.html#sites, #sistemas ...) */
{
const WA = 'https://wa.me/5511953914167?text=';
const PAGAMENTO = { q: 'Preciso pagar tudo adiantado?', a: 'Não. O padrão é 50% na aprovação da proposta e 50% na entrega. Em projetos maiores, dá para combinar parcelas mensais.' };
const ESCOPO = { q: 'E se eu precisar de algo fora do escopo?', a: 'Qualquer item fora do escopo combinado vira uma nova demanda, com orçamento separado. Nada de surpresa na fatura final.' };

const S = {
  sites: {
    nome: 'Sites e landing pages',
    titulo: 'Um site que trabalha 24 horas trazendo cliente para você.',
    lead: 'Landing pages e sites institucionais rápidos, bonitos e feitos para aparecer no Google e transformar visita em conversa no WhatsApp.',
    preco: 'a partir de R$ 800', prazo: '48 a 72 horas',
    planos: [
      { n: 'Landing page', p: 'R$ 800', t: 'a partir de, no ar em 48 a 72 horas', d: 'Uma página focada em conversão, ideal para lançamentos, promoções e serviços.' },
      { n: 'Site institucional', p: 'R$ 1.500', t: 'a partir de, no ar em 7 a 10 dias úteis', d: 'Até 5 páginas (início, serviços, sobre, blog e contato), preparado para o Google.' }
    ],
    inclui: ['Design exclusivo, na identidade da sua marca', 'Botão de WhatsApp e formulário de contato funcionando', 'Perfeito no celular, no tablet e no computador', 'SEO básico e Google Analytics configurados', 'Domínio e hospedagem configurados', '30 dias de suporte depois da entrega'],
    ideal: [
      ['Lançamentos e promoções', 'Uma página no ar em até 72 horas para captar contatos enquanto a campanha roda.'],
      ['Prestadores de serviço', 'Clínicas, escritórios, oficinas e estúdios que precisam ser encontrados no Google.'],
      ['Quem só tem Instagram', 'Um endereço próprio e profissional, que não depende do algoritmo.']
    ],
    extras: [['Manutenção mensal', 'Atualizações de conteúdo, backup e monitoramento.', 'R$ 200 por mês'], ['Textos do site', 'Criação dos textos e chamadas que convertem.', 'R$ 300'], ['Identidade visual', 'Logo, paleta de cores e guia de marca básico.', 'R$ 600']],
    faq: [
      { q: 'Vocês criam os textos e as imagens?', a: 'O conteúdo é enviado por você. Se precisar de ajuda com os textos, dá para incluir o serviço de textos do site.' },
      { q: 'Onde o site fica hospedado?', a: 'Recomendamos Vercel ou Netlify (gratuitos para sites estáticos) ou HostGator e Locaweb para sites com backend. A configuração está inclusa.' },
      { q: 'Posso pedir alterações durante o desenvolvimento?', a: 'Sim. Estão incluídas até 2 rodadas de revisão, e ajustes pequenos de texto, cor ou imagem não têm custo adicional.' },
      PAGAMENTO
    ]
  },
  sistemas: {
    nome: 'Sistemas web',
    titulo: 'Seu negócio inteiro num painel, acessível de qualquer lugar.',
    lead: 'Sistemas sob medida para reservas, orçamentos, cadastros, estoque e o que mais a sua operação precisar, com tudo organizado e atualizado em tempo real.',
    preco: 'sob orçamento', prazo: 'definido no diagnóstico',
    inclui: ['Levantamento do processo e desenho das telas', 'Painel administrativo com login e permissões por usuário', 'Agenda, cadastros, estoque ou pedidos do seu jeito', 'Relatórios e indicadores do negócio', 'Avisos automáticos por e-mail ou WhatsApp', 'Treinamento da equipe e suporte depois da entrega'],
    ideal: [
      ['Agendas e reservas', 'Reservas, orçamentos e calendário de disponibilidade sem conflito de datas.'],
      ['Controles em planilha', 'Estoque, pedidos e cadastros que hoje vivem espalhados em arquivos.'],
      ['Gestão com números', 'Indicadores do dia a dia num lugar só, para decidir com dados.']
    ],
    faq: [
      { q: 'Preciso instalar alguma coisa?', a: 'Não. O sistema roda no navegador, no computador ou no celular, com acesso por login.' },
      { q: 'Como ficam os meus dados?', a: 'Cada pessoa acessa com o próprio login e permissões definidas, e os dados ficam em um banco de dados com backup.' },
      ESCOPO, PAGAMENTO
    ]
  },
  integracoes: {
    nome: 'Integrações e APIs',
    titulo: 'Seus sistemas conversando entre si, sem ninguém digitar nada duas vezes.',
    lead: 'Conectamos loja virtual, ERP, CRM, planilhas, meios de pagamento e WhatsApp para a informação passar de um lado para o outro sozinha, com monitoramento.',
    preco: 'sob orçamento', prazo: 'definido no diagnóstico',
    inclui: ['Mapeamento dos sistemas e dos dados que precisam circular', 'Integrações por API REST, SOAP ou webhook', 'Conexão com ERP, CRM, e-commerce e planilhas', 'Tratamento de erros e reprocessamento automático', 'Monitoramento e alerta de falhas', 'Documentação técnica da integração'],
    ideal: [
      ['Loja virtual e ERP', 'Pedidos, estoque e notas sincronizados sem exportar planilha.'],
      ['Vendas e CRM', 'Todo contato do site, do WhatsApp ou de formulário entrando direto no CRM.'],
      ['Empresas em crescimento', 'Quando a equipe passa mais tempo copiando dados do que atendendo.']
    ],
    faq: [
      { q: 'Vocês integram com o sistema que eu já uso?', a: 'Se o sistema tem API, webhook ou exportação de dados, quase sempre dá. Confirmamos isso no diagnóstico, antes da proposta.' },
      { q: 'O que acontece se uma integração falhar?', a: 'As integrações têm tratamento de erro, reprocessamento e alerta, para o problema ser resolvido antes de afetar o cliente.' },
      { q: 'Qual a experiência de vocês com integração?', a: 'Mais de 10 anos integrando sistemas corporativos de missão crítica, com MuleSoft, APIs REST e SOAP e bancos de dados como SQL Server e Oracle.' },
      PAGAMENTO
    ]
  },
  automacao: {
    nome: 'Automação de processos',
    titulo: 'Tire o trabalho repetitivo das mãos da sua equipe.',
    lead: 'Mapeamos o processo e colocamos no automático: orçamentos, confirmações, lembretes, relatórios e cobranças rodando sozinhos, com aviso quando algo precisa de você.',
    preco: 'a partir de R$ 500', prazo: 'definido pelo escopo',
    inclui: ['Levantamento e mapeamento do processo atual', 'Integração entre sistemas por API ou webhook', 'Avisos automáticos por e-mail, WhatsApp ou Slack', 'Formulários ligados a planilhas e CRMs', 'Documentação do fluxo entregue', 'Treinamento para usar'],
    ideal: [
      ['Atendimento e vendas', 'Orçamento enviado na hora, retorno ao cliente e lembrete de pagamento sem depender da memória de ninguém.'],
      ['Financeiro e administrativo', 'Relatórios, conciliações e planilhas que se atualizam sozinhos.'],
      ['Operação', 'Pedidos, agendas e confirmações fluindo entre a equipe e o cliente.']
    ],
    faq: [
      { q: 'Que tipo de tarefa dá para automatizar?', a: 'Quase toda tarefa repetitiva que segue uma regra: copiar dados, enviar mensagens, gerar documentos, atualizar planilhas e avisar pessoas.' },
      { q: 'Preciso trocar os meus sistemas?', a: 'Não. A automação trabalha em cima das ferramentas que você já usa.' },
      ESCOPO, PAGAMENTO
    ]
  },
  ia: {
    nome: 'Agentes de IA',
    titulo: 'Atendimento que responde em segundos, a qualquer hora.',
    lead: 'Agentes de IA treinados com as informações do seu negócio para atender no WhatsApp ou no site, tirar dúvidas, qualificar clientes, agendar e passar para a equipe só o que importa.',
    preco: 'a partir de R$ 1.500', prazo: 'definido pelo escopo',
    inclui: ['Diagnóstico do melhor uso para o seu caso', 'Agente treinado com os dados do seu negócio', 'Integração com WhatsApp, site ou sistema', 'Painel para acompanhar as conversas', 'Ajuste de tom e de comportamento do agente', 'Documentação e treinamento da equipe'],
    ideal: [
      ['Atendimento no WhatsApp', 'Respostas imediatas para as perguntas que a equipe responde todo dia.'],
      ['Agendamentos e orçamentos', 'O agente coleta os dados, consulta a agenda e confirma com o cliente.'],
      ['Triagem de clientes', 'Separa curiosos de quem está pronto para comprar e entrega o contato quente para a equipe.']
    ],
    calc: true,
    faq: [
      { q: 'Quanto custa manter um agente rodando?', a: 'Depende do volume de conversas. A calculadora da Vektor mostra o custo de servidor, modelo de linguagem, API e banco de dados, linha por linha.' },
      { q: 'E se o agente não souber responder?', a: 'Definimos o que ele pode responder e em que momento passa a conversa para uma pessoa da equipe. Tudo fica registrado no painel.' },
      { q: 'Funciona no número de WhatsApp da empresa?', a: 'Sim, a integração é feita no número da sua empresa. No diagnóstico explicamos as opções e o custo de cada uma.' },
      PAGAMENTO
    ]
  },
  digitalizacao: {
    nome: 'Digitalização',
    titulo: 'Do papel e da planilha solta para um processo digital organizado.',
    lead: 'Transformamos fichas, cadernos, planilhas espalhadas e controles manuais em processos digitais com histórico, busca, indicadores e acesso pelo celular.',
    preco: 'sob orçamento', prazo: 'definido no diagnóstico',
    inclui: ['Diagnóstico dos controles e documentos atuais', 'Formulários digitais no lugar das fichas de papel', 'Base de dados organizada, com busca e histórico', 'Migração dos dados que você já tem', 'Indicadores para acompanhar o processo', 'Treinamento da equipe'],
    ideal: [
      ['Fichas e cadastros em papel', 'Clientes, pacientes, alunos ou pedidos que hoje vivem em pastas e cadernos.'],
      ['Planilhas sem dono', 'Várias versões do mesmo arquivo circulando por e-mail e WhatsApp.'],
      ['Aprovações que travam', 'Pedidos e assinaturas que dependem de alguém estar no escritório.']
    ],
    faq: [
      { q: 'Vou perder o que já tenho registrado?', a: 'Não. Fazemos a migração do que você já tem nas planilhas e, quando possível, dos registros em papel.' },
      { q: 'A equipe vai conseguir usar?', a: 'As telas são desenhadas a partir da rotina da equipe, e o treinamento está incluso.' },
      ESCOPO, PAGAMENTO
    ]
  }
};
const ORDEM = ['sites', 'sistemas', 'integracoes', 'automacao', 'ia', 'digitalizacao'];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = document.getElementById('app');

function render() {
  const id = atual;
  const s = S[id];
  const wa = WA + encodeURIComponent(`Olá! Vim pelo site da Vektor e quero um orçamento de ${s.nome}.`);
  document.title = `${s.nome} · Vektor`;
  document.getElementById('navcta').href = wa;

  app.innerHTML = `
<section class="hero">
  <div class="in shead">
    <div data-port="h1">
      <p class="crumb"><a href="index.html">Início</a> / <a href="index.html#servicos">Serviços</a> / ${esc(s.nome)}</p>
      <h1>${esc(s.titulo)}</h1>
      <p class="lead">${esc(s.lead)}</p>
      <div class="ctas"><a class="btn pri" href="${wa}" target="_blank" rel="noopener">Pedir orçamento</a><a class="btn ghost" href="#incluso">Ver o que está incluso</a></div>
    </div>
    <aside class="spec">
      <span class="ico" data-ico="${id}"></span>
      <h3>${esc(s.nome)}</h3>
      <dl>
        <dt>Investimento</dt><dd class="price">${esc(s.preco)}</dd>
        <dt>Prazo</dt><dd>${esc(s.prazo)}</dd>
        <dt>Orçamento</dt><dd>em até 4 horas</dd>
        <dt>Suporte</dt><dd>30 dias após a entrega</dd>
        <dt>Pagamento</dt><dd>50% no início, 50% na entrega</dd>
      </dl>
      <a class="btn pri" href="${wa}" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </aside>
  </div>
</section>

${s.planos ? `<section class="band alt"><div class="in">
  <div class="head" data-port="h2"><h2>Escolha o formato.</h2></div>
  <div class="plans">${s.planos.map(p => `<div class="plan"><h3>${esc(p.n)}</h3><p class="p">${esc(p.p)}</p><p class="t">${esc(p.t)}</p><p>${esc(p.d)}</p></div>`).join('')}</div>
</div></section>` : ''}

<section class="band${s.planos ? '' : ' alt'}" id="incluso"><div class="in">
  <div class="head" data-port="h2"><h2>O que está incluso.</h2></div>
  <ul class="incl" data-port="li">${s.inclui.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
</div></section>

<section class="band${s.planos ? ' alt' : ''}"><div class="in">
  <div class="head" data-port="h2"><h2>Para quem é.</h2></div>
  <div class="uses" data-port="h3">${s.ideal.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
</div></section>

${s.extras ? `<section class="band"><div class="in">
  <div class="head" data-port="h2"><h2>Adicionais.</h2><p class="sub">Para quem quer o pacote completo.</p></div>
  <div class="plans" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))">${s.extras.map(([n, d, p]) => `<div class="plan"><h3>${esc(n)}</h3><p class="p">${esc(p)}</p><p>${esc(d)}</p></div>`).join('')}</div>
</div></section>` : ''}

${s.calc ? `<section class="band"><div class="in">
  <div class="head" data-port="h2"><h2>Quanto custa manter um agente rodando?</h2><p class="sub">Calcule o custo de servidor, modelo de linguagem, API e banco de dados, linha por linha, antes de contratar.</p></div>
  <a class="btn ghost" href="https://calculadora.vektordev.com.br/" target="_blank" rel="noopener">Abrir a calculadora</a>
</div></section>` : ''}

<section class="band alt"><div class="in">
  <div class="head" data-port="h2"><h2>Como trabalhamos.</h2></div>
  <div class="route" data-port=".stop>i">
    <i class="base"></i><i class="bar"></i>
    <div class="stop" style="--i:0"><i></i><h3>Diagnóstico</h3><p>Entendemos o processo, os sistemas que você já usa e onde está o gargalo.</p></div>
    <div class="stop" style="--i:1"><i></i><h3>Proposta</h3><p>Escopo, prazo e investimento por escrito, em até 4 horas.</p></div>
    <div class="stop" style="--i:2"><i></i><h3>Desenvolvimento</h3><p>Entregas parciais para você ver, testar e pedir ajustes.</p></div>
    <div class="stop" style="--i:3"><i></i><h3>Entrega e suporte</h3><p>Publicamos, treinamos sua equipe e seguimos junto por 30 dias.</p></div>
  </div>
</div></section>

<section class="band"><div class="in">
  <div class="head" data-port="h2"><h2>Perguntas frequentes.</h2></div>
  <div class="faq">${s.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
</div></section>

<section class="band alt"><div class="in">
  <div class="head" data-port="h2"><h2>Outros serviços.</h2><p class="sub">Tudo se conecta: comece por um e cresça para os outros.</p></div>
  <div class="others">${ORDEM.filter(k => k !== id).map(k => `<a href="#${k}"><span class="ico" data-ico="${k}"></span><b>${esc(S[k].nome)}</b></a>`).join('')}</div>
</div></section>

<section class="final" id="contato"><div class="in">
  <h2>Vamos colocar isso para rodar no seu negócio?</h2>
  <p class="sub">Conte o que você precisa e receba um orçamento em até 4 horas, sem compromisso.</p>
  <div class="ctas"><a class="btn pri" data-port="" href="${wa}" target="_blank" rel="noopener">Pedir orçamento no WhatsApp</a></div>
</div></section>`;
}

let atual = '';
function trocar() {
  const id = S[location.hash.slice(1)] ? location.hash.slice(1) : (atual || 'sites');
  if (id === atual) return;
  atual = id;
  render();
}
trocar();
addEventListener('hashchange', () => {
  const antes = atual;
  trocar();
  if (atual !== antes) { scrollTo({ top: 0, behavior: 'instant' }); window.VK?.fillIcons(); window.VK?.relayout(); }
});
/* links internos (#incluso, #contato) rolam a página sem trocar o serviço do endereço */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || S[a.getAttribute('href').slice(1)]) return;
  const alvo = document.getElementById(a.getAttribute('href').slice(1));
  if (alvo) { e.preventDefault(); alvo.scrollIntoView({ behavior: 'smooth' }); }
});
}
