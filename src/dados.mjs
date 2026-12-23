/* Vektor — conteúdo do site. Edite aqui e rode: node scripts/build.mjs */

export const SITE = {
  url: 'https://vektordev.com.br',
  nome: 'Vektor',
  wa: '5511953914167',
  waTexto: '(11) 95391-4167',
  waTel: '+55 11 95391-4167',
  instagram: 'https://www.instagram.com/vektordev/',
  arroba: '@vektordev',
  linkedin: 'https://linkedin.com/company/vektor-dev',
  calculadora: 'https://calculadora.vektordev.com.br/',
  /* ID do Google Analytics 4 (G-XXXXXXXXXX). Também pode vir da variável GA_ID na Vercel. */
  ga: 'G-B9G1BMH1EB',
  /* Código de verificação do Google Search Console (só o content da meta tag), se usar esse método */
  gsc: ''
};

export const ICONS = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle class="pt" cx="17.3" cy="6.7" r="1.2"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 10.5V16.5M8 7.5v.01M11.5 16.5v-6M11.5 13.2c0-1.7 1-2.8 2.4-2.8s2.3 1 2.3 2.8v3.3"/>',
  sites: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 13h7M7 16h4"/>',
  seo: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.8 12.2l2-2 1.6 1.4 2.3-2.8"/>',
  busca: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  ia: '<path d="M4 6a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6v8a2.5 2.5 0 0 1-2.5 2.5H10L5.5 20.5v-4A2.5 2.5 0 0 1 4 14z"/><path d="M12 6.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/>',
  automacao: '<path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3L19.5 9"/><path d="M19.5 4.5V9H15"/><path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4.5 15"/><path d="M4.5 19.5V15H9"/>',
  sistemas: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4M7.5 14h3M7.5 17h6"/>',
  integracoes: '<rect x="2.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="14.5" y="13.5" width="7" height="7" rx="1.6"/><path d="M9.5 7h3.5a2 2 0 0 1 2 2v4.5M6 10.5V15a2 2 0 0 0 2 2h6.5"/>',
  digitalizacao: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  conversa: '<path d="M4 6a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6v8a2.5 2.5 0 0 1-2.5 2.5H10L5.5 20.5v-4A2.5 2.5 0 0 1 4 14z"/><path d="M8 8.5h8M8 12h5"/>',
  venda: '<path d="M3 4h2.5l2.2 10.5h10.8L21 7H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  financeiro: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.6-.8-1.6-1.2-2.8-1.2-1.7 0-2.8.9-2.8 2.1 0 2.8 5.8 1.4 5.8 4.2 0 1.2-1.2 2.1-3 2.1-1.3 0-2.4-.5-3-1.4M12 6v2M12 16v2"/>',
  planilha: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M3 14.5h18M9 4v16"/>',
  aviso: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>'
};

export const ORDEM = ['sites', 'seo', 'sistemas', 'integracoes', 'digitalizacao', 'automacao', 'ia'];

/* Como cada serviço aparece na lista da home */
export const GRUPOS = [
  ['Para ser encontrado', ['sites', 'seo']],
  ['Para organizar a empresa', ['sistemas', 'integracoes', 'digitalizacao']],
  ['Para ganhar tempo', ['automacao', 'ia']]
];
export const LINHA = {
  sites: ['Um site profissional, rápido e feito para transformar visita em contato no WhatsApp.', 'a partir de', 'R$ 800'],
  seo: ['Sua empresa aparecendo no Google quando o cliente procura o que você vende.', 'plano mensal', 'Sob orçamento'],
  sistemas: ['Agenda, pedidos, estoque e clientes num só lugar, no computador ou no celular.', 'orçamento em 4 horas', 'Sob orçamento'],
  integracoes: ['Seus programas trocando informação, sem ninguém digitar a mesma coisa duas vezes.', 'orçamento em 4 horas', 'Sob orçamento'],
  digitalizacao: ['Fichas, laudos e formulários preenchidos e organizados automaticamente.', 'orçamento em 4 horas', 'Sob orçamento'],
  automacao: ['Orçamentos, cobranças, lembretes e relatórios que se fazem sozinhos.', 'a partir de', 'R$ 500'],
  ia: ['Um atendente no WhatsApp que responde na hora, tira dúvidas e agenda, 24 horas por dia.', 'a partir de', 'R$ 1.500']
};

/* Descrição que aparece no Google, e preço inicial para os dados estruturados */
export const META = {
  sites: ['Landing pages e sites rápidos, com a cara da sua marca, feitos para aparecer no Google e trazer contato no WhatsApp. A partir de R$ 800, no ar em 72 horas.', 800],
  seo: ['SEO para pequenas empresas: apareça no Google e no Maps quando o cliente procura o que você vende. Plano mensal com relatório em português claro.'],
  sistemas: ['Sistema sob medida para a sua empresa: agenda, pedidos, estoque e clientes num lugar só, no computador e no celular. Orçamento em até 4 horas.'],
  integracoes: ['Ligamos loja virtual, sistema de gestão, planilhas e pagamentos para a informação passar sozinha, sem digitar duas vezes. Orçamento em até 4 horas.'],
  digitalizacao: ['Laudos, fichas e formulários preenchidos automaticamente com os dados que você já tem. Digitalização de documentos para pequenas empresas.'],
  automacao: ['Orçamentos, lembretes, cobranças e relatórios que se fazem sozinhos. Automação de processos para pequenas empresas, a partir de R$ 500.', 500],
  ia: ['Atendente com IA no WhatsApp da sua empresa: responde na hora, tira dúvidas, agenda e chama a equipe quando precisa. A partir de R$ 1.500.', 1500]
};

/* Projetos reais. on = no ar ou funcionando (o selo do logo aparece completo) */
export const PROJETOS = [
  { n: 'Doca Instalações', st: 'No ar', on: true, logo: '/clientes/doca.webp', logoEscuro: true, url: 'https://www.docainstalacoes.com.br/', d: 'Criamos o site e cuidamos do SEO todo mês. A Doca aparece no Google para quem procura o serviço dela, e o site traz clientes novos.', sv: ['sites', 'seo'] },
  { n: 'Concreto M.E Mix', st: 'No ar', on: true, logo: '/clientes/concreto-memix.webp', url: 'https://www.concretomemix.com.br/', d: 'Concreteira com 24 anos de mercado em Osasco e região. Fizemos o site novo, com os serviços explicados e o pedido de orçamento chegando direto no WhatsApp.', sv: ['sites'] },
  { n: 'Next Waves Engenharia', st: 'Automação funcionando', on: true, logo: '/clientes/next-waves.svg', ig: 'https://www.instagram.com/next_waves_engenharia/', d: 'Empresa de engenharia. A automação de laudos já está rodando: os laudos saem preenchidos com os dados certos, sem ninguém digitar um por um. O site novo, para apresentar os serviços e transformar visita em contato, está em desenvolvimento.', sv: ['automacao', 'digitalizacao', 'sites'] },
  { n: 'Made in Brasil', st: 'Em fase final', on: false, logo: '/clientes/made-in-brasil.webp', logoCheio: true, ig: 'https://www.instagram.com/ingles_madeinbrasil/', d: 'Escola de inglês. Estamos ligando os sistemas da escola com automação, para a informação ir de um lado para o outro sem ninguém digitar de novo.', sv: ['integracoes', 'automacao'] }
];

/* Páginas de serviço */
const PAGAMENTO = { q: 'Preciso pagar tudo adiantado?', a: 'Não. O padrão é 50% na aprovação da proposta e 50% na entrega. Em projetos maiores, dá para combinar parcelas mensais.' };
const ESCOPO = { q: 'E se eu precisar de mais alguma coisa depois?', a: 'O que ficar fora do combinado vira um novo pedido, com orçamento separado e aprovado por você antes. Nada de surpresa na conta.' };

export const S = {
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
