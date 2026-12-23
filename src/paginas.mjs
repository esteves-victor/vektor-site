/* Vektor — modelos das páginas. Gera HTML pronto (o Google lê tudo sem depender de JavaScript). */
import { SITE, ICONS, ORDEM, GRUPOS, LINHA, META, PROJETOS, S } from './dados.mjs';

export const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
const WA_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
const MSG = 'Olá! Vim pelo site da Vektor e quero um orçamento.';
const msgDe = id => `Olá! Vim pelo site da Vektor e quero um orçamento de ${S[id].nome}.`;
const waHref = msg => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`;
/* Todo link de WhatsApp diz de onde veio (data-local), para a medição */
const wa = (msg, local, cls, rotulo, extra = '') =>
  `<a class="${cls}" href="${esc(waHref(msg))}" target="_blank" rel="noopener" data-wa data-local="${local}"${extra}>${rotulo}</a>`;
const social = (rede, local, cls, conteudo, extra = '') => `<a${cls ? ` class="${cls}"` : ''} href="${esc(SITE[rede])}" target="_blank" rel="noopener" data-social="${rede}" data-local="${local}"${extra}>${conteudo}</a>`;
const svcLink = (k, local, cls, conteudo) => `<a${cls ? ` class="${cls}"` : ''} href="/servicos/${k}" data-svc="${k}" data-local="${local}">${conteudo}</a>`;
const minusc = n => /^[A-Z][a-zà-ú]/.test(n) ? n.charAt(0).toLowerCase() + n.slice(1) : n;

const LOGO = '<svg viewBox="0 0 26 26" fill="none" aria-hidden="true"><rect x=".75" y=".75" width="24.5" height="24.5" rx="4" stroke="currentColor" stroke-width="1.4"/><path d="M6 18L10.5 8.5L15 14L18.5 8.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18.5" cy="8.5" r="2" fill="#0057FF"/></svg>';
const LOGO_ESCURO = '<svg viewBox="0 0 26 26" fill="none" aria-hidden="true"><rect x=".75" y=".75" width="24.5" height="24.5" rx="4" stroke="#00D4FF" stroke-width="1.4"/><path d="M6 18L10.5 8.5L15 14L18.5 8.5" stroke="#00D4FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18.5" cy="8.5" r="2" fill="#0057FF"/></svg>';
const MARCA_GRANDE = '<svg class="mark" viewBox="0 0 26 26" aria-hidden="true"><rect x=".75" y=".75" width="24.5" height="24.5" rx="4"/><path d="M6 18L10.5 8.5L15 14L18.5 8.5"/><circle cx="18.5" cy="8.5" r="1.6"/></svg>';
const SELO = '<svg class="pm" viewBox="0 0 26 26" aria-hidden="true"><rect x=".75" y=".75" width="24.5" height="24.5" rx="4"/><path class="rail" d="M6 18L10.5 8.5L15 14L18.5 8.5"/><path class="ln" pathLength="100" d="M6 18L10.5 8.5L15 14L18.5 8.5"/><circle cx="18.5" cy="8.5" r="2"/></svg>';
const SIMBOLO_WA = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-wa" viewBox="0 0 24 24"><path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.7 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.3.6-.1.9-.9 1.6-1.9 1.6-2.9 0-6.4-3.3-6.4-6.2 0-.6.1-1 .3-1.4z" fill="currentColor"/></symbol></svg>';

const ROTA = (dev, fimTitulo, fim, fimTxt) => `<div class="route">
      <svg aria-hidden="true"></svg>
      <ol>
        <li><h3>Conversa</h3><b class="when">Hoje mesmo</b><p>Você conta pelo WhatsApp o que precisa, do seu jeito, sem termos técnicos.</p></li>
        <li><h3>Orçamento</h3><b class="when">Em até 4 horas</b><p>Você recebe o que será feito, o prazo e o preço fechado.</p></li>
        <li><h3>Desenvolvimento</h3><b class="when">${esc(dev)}</b><p>Você acompanha o andamento e aprova cada parte antes de ir ao ar.</p></li>
        <li><h3>${esc(fimTitulo)}</h3><b class="when">${esc(fim)}</b><p>${esc(fimTxt)}</p></li>
      </ol>
    </div>`;

const faixaInsta = local => social('instagram', local, 'igrow', `<span class="igm">${ico('instagram')}</span>
      <span class="igh"><b>${SITE.arroba}</b><span>no Instagram</span></span>
      <span class="igb"><span class="igp">Mais projetos, bastidores e novidades da Vektor.</span><span class="btn b-ghost sm">Seguir no Instagram</span></span>`);
/* Projetos: logo do cliente num quadrado branco (ou a marca da Vektor, se ainda não houver logo) e links de referência */
const marca = p => p.logo ? `<span class="plogo${p.logoCheio ? ' cheio' : ''}${p.logoEscuro ? ' escuro' : ''}"><img src="${esc(p.logo)}" alt="Logo ${esc(p.n)}" width="64" height="64" loading="lazy" decoding="async"></span>` : SELO;
const refLinks = p => [
  p.url && `<a href="${esc(p.url)}" target="_blank" rel="noopener" data-projeto="${esc(p.n)}" data-destino="site">Ver o site</a>`,
  p.ig && `<a href="${esc(p.ig)}" target="_blank" rel="noopener" data-projeto="${esc(p.n)}" data-destino="instagram">${ico('instagram')}Ver no Instagram</a>`
].filter(Boolean).join('');
const projetos = (lista, local) => lista.map((p, i) => `<article class="proj${p.on ? ' on' : ''}">${marca(p)}
      <div class="ph"><h3>${esc(p.n)}</h3><span class="st">${esc(p.st)}</span>${refLinks(p) ? `<div class="plinks">${refLinks(p)}</div>` : ''}</div>
      <div class="pb"><p>${esc(p.d)}</p><ul class="tags">${p.sv.map(k => `<li>${svcLink(k, local, '', `<i>${ico(k)}</i>${esc(S[k].nome)}`)}</li>`).join('')}</ul></div>
    </article>`).join('\n    ');

/* Dados estruturados (Google entende quem é a empresa e o que ela oferece) */
const EMPRESA = {
  '@type': 'ProfessionalService', '@id': `${SITE.url}/#empresa`, name: SITE.nome, url: `${SITE.url}/`,
  logo: `${SITE.url}/icon-512.png`, image: `${SITE.url}/og.png`, telephone: SITE.waTel,
  description: 'Sites, SEO, sistemas, integrações e automações para pequenas e médias empresas.',
  address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
  areaServed: { '@type': 'Country', name: 'Brasil' }, sameAs: [SITE.instagram, SITE.linkedin]
};
const ld = obj => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...obj }).replace(/</g, '\\u003c')}</script>`;

/* Esqueleto comum: cabeça, menu, rodapé, botão flutuante, aviso de cookies */
export function layout({ titulo, desc, caminho, corpo, pagina, servico, jsonld = '', scripts = [], waMsg = MSG, ga, assets, indexar = true }) {
  const url = SITE.url + (caminho === '/' ? '/' : caminho);
  const naHome = pagina === 'home';
  const ancora = h => (naHome ? '' : '/') + h;
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
${indexar ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Vektor">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0057FF">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${SITE.gsc ? `<meta name="google-site-verification" content="${esc(SITE.gsc)}">\n` : ''}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@500;600;700;800&family=Funnel+Sans:wght@400;500;600&family=Space+Mono:wght@700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${assets.css}">
<script>
/* Medição: o Google Analytics só grava cookies depois que a pessoa aceita (LGPD) */
window.dataLayer = window.dataLayer || []; function gtag(){ dataLayer.push(arguments); }
var vkOk = null; try { vkOk = localStorage.getItem('vk-cookies'); } catch (e) {}
gtag('consent', 'default', { analytics_storage: vkOk === 'sim' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
</script>
${ga ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(ga)}"></script>
<script>gtag('js', new Date()); gtag('config', '${esc(ga)}');</script>
` : ''}${jsonld}
</head>
<body data-pagina="${pagina}"${servico ? ` data-servico="${servico}"` : ''}${ga ? ' data-ga' : ''}>

<header class="nav">
  <div class="in">
    <a class="logo" href="/" aria-label="Vektor, início">${LOGO}<span>VEKTOR</span></a>
    <nav id="menu" aria-label="Principal">
      <a href="${ancora('#servicos')}">Serviços</a>
      <a href="${ancora('#projetos')}">Projetos</a>
      <a href="${ancora('#como')}">Como funciona</a>
      <a href="${ancora('#perguntas')}">Perguntas</a>
      <a href="#contato">Contato</a>
    </nav>
    ${social('instagram', 'menu', 'nav-ig', ico('instagram'), ` aria-label="Instagram da Vektor, ${SITE.arroba}" title="${SITE.arroba} no Instagram"`)}
    ${wa(waMsg, 'menu', 'btn b-blue sm', 'Pedir orçamento')}
    <button class="burger" id="burger" aria-expanded="false" aria-controls="menu">Menu</button>
  </div>
</header>

<main>
${corpo}
</main>

<footer class="foot">
  <div class="in">
    <div>
      <a class="logo" href="/" aria-label="Vektor, início">${LOGO_ESCURO}<span>VEKTOR</span></a>
      <p>Sites, SEO, sistemas e automações para pequenas e médias empresas. São Paulo, SP.</p>
    </div>
    <div><h2>Serviços</h2><ul>${ORDEM.map(k => `<li>${svcLink(k, 'rodape', '', esc(S[k].nome))}</li>`).join('')}</ul></div>
    <div><h2>Contato</h2><ul class="ct"><li>${wa(waMsg, 'rodape', '', `${WA_ICO}<span><span class="nw">${SITE.waTexto}</span><small>WhatsApp</small></span>`)}</li><li>${social('instagram', 'rodape', '', `${ico('instagram')}<span>${SITE.arroba}<small>Instagram</small></span>`)}</li><li>${social('linkedin', 'rodape', '', `${ico('linkedin')}<span>Vektor<small>LinkedIn</small></span>`)}</li></ul></div>
    <p class="legal">© ${new Date().getFullYear()} Vektor · <a href="/privacidade">Privacidade</a>${ga ? ' · <button type="button" class="linkbtn" data-cookies>Preferências de cookies</button>' : ''}</p>
  </div>
</footer>

${wa(waMsg, 'flutuante', 'wa', '<svg viewBox="0 0 24 24" aria-hidden="true" style="color:#fff"><use href="#i-wa"/></svg>', ' aria-label="Conversar no WhatsApp"')}
${ga ? `
<div class="ck" id="ck" role="dialog" aria-label="Cookies" hidden>
  <p>Usamos cookies do Google Analytics para saber quais páginas ajudam mais e melhorar o site. <a href="/privacidade">Saiba mais</a></p>
  <div><button type="button" class="btn b-blue sm" data-ck="sim">Aceitar</button><button type="button" class="btn b-line sm" data-ck="nao">Recusar</button></div>
</div>
` : ''}
${SIMBOLO_WA}

<script src="${assets.site}"></script>
${scripts.map(s => `<script src="${s}"></script>`).join('\n')}
</body>
</html>
`;
}

/* ---------- Home ---------- */
const NODES = [
  { x: 100, y: 100, t: 'Google', i: 'busca', s: 1 },
  { x: 300, y: 100, t: 'Seu site', i: 'sites', s: 1 },
  { x: 500, y: 100, t: 'WhatsApp', i: 'conversa', s: 2 },
  { x: 500, y: 320, t: 'Sistema', i: 'sistemas', s: 3 },
  { x: 300, y: 320, t: 'Financeiro', i: 'financeiro', s: 4 },
  { x: 100, y: 320, t: 'Planilha', i: 'planilha', s: 4 },
  { x: 300, y: 540, t: 'Automação', i: 'automacao', s: 5 },
  { x: 500, y: 540, t: 'Cliente avisado', i: 'aviso', s: 5 },
  { x: 100, y: 540, t: 'Documentos', i: 'digitalizacao', s: 6 }
];
const EDGES = [['M146 100H254', 1], ['M346 100H454', 2], ['M500 194V274', 3], ['M454 320H346', 4], ['M254 320H146', 4], ['M300 414V494', 5], ['M346 540H454', 5], ['M254 540H146', 6]];
const PASSOS = [
  ['seo', 'O cliente procura no Google e encontra você.', 'Com um site bem posicionado, sua empresa aparece para quem já está procurando o que você vende.', 'Cliente encontra o seu site no Google'],
  ['sites', 'Ele entra no seu site e chama você no WhatsApp.', 'Preço, endereço e o botão de WhatsApp sempre à mão. Mais gente encontrando a sua empresa vira mais contato todo mês.', 'Mais contatos chegando no WhatsApp'],
  ['sistemas', 'O pedido entra direto no seu sistema.', 'Agenda, pedidos e clientes organizados num só lugar, sem caderno e sem planilha perdida.', 'O pedido entra no seu sistema'],
  ['integracoes', 'A informação chega sozinha onde precisa.', 'O financeiro e as planilhas se atualizam automaticamente. Ninguém digita a mesma coisa duas vezes.', 'Financeiro e planilha atualizados sozinhos'],
  ['automacao', 'Confirmações e cobranças saem no automático.', 'Sua equipe para de repetir tarefas e volta a cuidar dos clientes.', 'Confirmação e cobrança no automático'],
  ['digitalizacao', 'Documentos e laudos se preenchem sozinhos.', 'Fichas, laudos e relatórios gerados com os dados que já estão no sistema.', 'Laudos e documentos prontos sozinhos']
];
const FAQ_HOME = [
  ['Quanto custa um site?', 'Landing page a partir de R$ 800 e site institucional a partir de R$ 1.500. Sistemas, integrações e automações dependem do que você precisa, e o orçamento sai em até 4 horas, com preço fechado.'],
  ['Preciso entender de tecnologia?', 'Não. Você explica como funciona o seu negócio e nós cuidamos de todo o resto, explicando cada passo em português claro.'],
  ['Quanto tempo leva?', 'Uma landing page fica pronta em 48 a 72 horas e um site institucional em 7 a 10 dias úteis. Sistemas e automações têm o prazo definido na proposta.'],
  ['Como funciona o pagamento?', '50% na aprovação da proposta e 50% na entrega. Em projetos maiores, dá para combinar parcelas mensais.'],
  ['E depois que fica pronto?', 'Você tem 30 dias de suporte inclusos. Depois, se quiser, a manutenção mensal sai a partir de R$ 200, com atualizações, backup e monitoramento.'],
  ['Vocês atendem empresas pequenas?', 'Sim, a maior parte dos nossos clientes são pequenas empresas. O projeto começa do tamanho que cabe no seu momento e cresce junto com você.']
];
const DICIONARIO = [
  ['SEO', 'Aparecer no Google quando procuram o que você vende.'],
  ['Landing page', 'Uma página só, feita para o cliente chamar você.'],
  ['Sistema sob medida', 'Um programa feito do jeito que a sua empresa já trabalha.'],
  ['Integração', 'Um programa passando informação para o outro, sozinho.'],
  ['Automação', 'Aquela tarefa repetida passando a se fazer sozinha.'],
  ['Hospedagem', 'O lugar onde o seu site fica guardado e no ar.']
];
const faq = lista => `<div class="faq">${lista.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;

export function home(opts) {
  const palavras = 'Sites, sistemas e automações que fazem sua empresa vender mais.'.split(' ');
  const corpo = `<section class="hero">
  <div class="txt">
    <h1>${palavras.map((p, i) => `<span class="w" style="--i:${i}">${p}</span>`).join(' ')}</h1>
    <p class="sub">A Vektor coloca a sua empresa no Google com um site que faz o cliente chamar você no WhatsApp, e cria os sistemas e automações que acabam com o trabalho manual. Tudo pensado para pequenas e médias empresas.</p>
    <div class="ctas">
      ${wa(MSG, 'topo', 'btn b-blue', `${WA_ICO}Pedir orçamento no WhatsApp`)}
      <a class="btn b-line" href="#servicos" data-local="topo">Ver serviços</a>
    </div>
    <ul class="promises">
      <li>Orçamento em até 4 horas</li>
      <li>Preço fechado antes de começar</li>
      <li>Suporte depois da entrega</li>
    </ul>
  </div>
  <div class="stage">
    <div class="journey" role="img" aria-label="A jornada do cliente na linha do logo da Vektor: procura no Google, encontra a sua empresa, chama você no WhatsApp e vira venda">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <path class="rail" d="M80 470L238 170L397 344L520 170"/>
        <path class="line" pathLength="100" d="M80 470L238 170L397 344L520 170"/>
        <path class="pulse" pathLength="100" d="M80 470L238 170L397 344L520 170"/>
        <path class="pulse p2" pathLength="100" d="M80 470L238 170L397 344L520 170"/>
        <circle class="v" cx="80" cy="470" r="13" style="animation-delay:.35s"/>
        <circle class="v" cx="238" cy="170" r="13" style="animation-delay:1.2s"/>
        <circle class="v" cx="397" cy="344" r="13" style="animation-delay:1.7s"/>
        <circle class="ring" cx="520" cy="170" r="20"/>
        <circle class="end" cx="520" cy="170" r="20"/>
      </svg>
      <span class="chip c1" style="left:3%;top:83%;animation-delay:.5s"><i>${ico('busca')}</i>Cliente procura no Google</span>
      <span class="chip c2" style="left:14%;top:13%;animation-delay:1.3s"><i>${ico('sites')}</i>Encontra a sua empresa</span>
      <span class="chip c3" style="left:50%;top:64%;animation-delay:1.8s"><i>${ico('conversa')}</i>Chama você no WhatsApp</span>
      <span class="chip c4" style="right:1%;top:14%;animation-delay:2.3s"><i>${ico('venda')}</i>Mais contatos, mais vendas</span>
    </div>
  </div>
</section>

<section class="band black" id="servicos" data-secao="servicos">
  <div class="in">
    <div class="svc-head">
      <h2>O que a Vektor faz pela sua empresa.</h2>
      <p class="sub">Escolha um serviço ou combine vários. Tudo é feito para conversar entre si, então dá para começar pequeno e crescer sem refazer nada.</p>
    </div>
${GRUPOS.map(([g, ks]) => `    <div class="group">
      <h3>${g}</h3>
${ks.map(k => `      ${svcLink(k, 'lista', 'row', `<span class="ic">${ico(k)}</span><h4>${esc(S[k].nome)}</h4><p>${esc(LINHA[k][0])}</p><span class="pr"><small>${esc(LINHA[k][1])}</small>${esc(LINHA[k][2])}</span>`)}`).join('\n')}
    </div>`).join('\n')}
  </div>
</section>

<section class="band" id="conecta" data-secao="diagrama">
  <div class="in">
    <h2 style="max-width:18ch">Veja como tudo se conecta na sua empresa.</h2>
    <p class="sub">Role a página e acompanhe um cliente do primeiro clique até a venda. Cada peça é um serviço da Vektor.</p>
    <div class="story" style="margin-top:clamp(40px,6vw,72px)">
      <div class="steps" id="steps">
${PASSOS.map(([k, h, p, agora], i) => `        <div class="step" data-step="${i + 1}" data-now="${esc(agora)}"><span class="n">${i + 1} de 6</span><h3>${esc(h)}</h3><p>${esc(p)}</p>${svcLink(k, 'diagrama', '', esc(S[k].nome))}</div>`).join('\n')}
      </div>
      <div class="board" id="board" aria-hidden="true">
        <div class="bar6"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <p class="now" id="now">Sua empresa, peça por peça</p>
        <svg id="net" viewBox="0 0 600 640" preserveAspectRatio="xMidYMid meet">
${EDGES.map(([d, s]) => `          <g class="ed" data-s="${s}"><path class="e" d="${d}"/><path class="el" pathLength="100" d="${d}"/><path class="ep" pathLength="100" d="${d}"/></g>`).join('\n')}
${NODES.map(n => `          <g class="nd" data-s="${n.s}"><g class="pl"><rect class="bx" x="${n.x - 46}" y="${n.y - 46}" width="92" height="92" rx="18"/><g class="ig" transform="translate(${n.x - 22} ${n.y - 22}) scale(1.83)">${ICONS[n.i]}</g></g><rect class="halo" x="${n.x - 46}" y="${n.y - 46}" width="92" height="92" rx="18"/><text x="${n.x}" y="${n.y + 78}">${n.t}</text></g>`).join('\n')}
        </svg>
      </div>
    </div>
  </div>
</section>

<section class="band black" id="projetos" data-secao="projetos">
  <div class="in">
    <div class="svc-head">
      <h2>Trabalhos recentes.</h2>
      <p class="sub">Do site que traz cliente pelo Google à automação que preenche laudos sozinha.</p>
    </div>
    <div class="projs" data-go>
    ${projetos(PROJETOS, 'projetos')}
    </div>
    ${faixaInsta('projetos')}
  </div>
</section>

<section class="band" data-secao="explicacao">
  <div class="in why">
    <div>
      <h2>Tecnologia de empresa grande, explicada em português claro.</h2>
      <p class="sub">São mais de 10 anos criando e ligando sistemas em grandes empresas. Você recebe esse mesmo cuidado, sem precisar entender de tecnologia.</p>
    </div>
    <dl class="dict">
      <div class="dh"><dt>Quando a gente fala</dt><dd>Quer dizer</dd></div>
${DICIONARIO.map(([t, d]) => `      <div><dt>${t}</dt><dd>${d}</dd></div>`).join('\n')}
    </dl>
  </div>
</section>

<section class="band black" id="como" data-secao="como-funciona">
  <div class="in">
    <h2>Do primeiro contato ao sistema funcionando.</h2>
    <p class="sub">Quatro passos, sem burocracia.</p>
    ${ROTA('Landing page em até 72 horas', 'Entrega e suporte', '30 dias de suporte', 'Colocamos no ar, ensinamos a usar e seguimos junto depois da entrega.')}
  </div>
</section>

<section class="band" id="perguntas" data-secao="perguntas">
  <div class="in faq-wrap">
    <div>
      <h2>Perguntas que todo mundo faz.</h2>
      <p class="sub">Ficou alguma dúvida? Chama no WhatsApp que a gente responde.</p>
      <div class="ctas">${wa(MSG, 'perguntas', 'btn b-blue', `${WA_ICO}Tirar dúvida no WhatsApp`)}</div>
    </div>
    ${faq(FAQ_HOME)}
  </div>
</section>

<section class="band blue final" id="contato" data-secao="contato">
  <div class="in wrap">
    <div>
      <h2>Conte o que a sua empresa precisa.</h2>
      <p class="sub">Você recebe um orçamento em até 4 horas, com preço fechado e sem compromisso.</p>
      <div class="ctas">
        ${wa(MSG, 'final', 'btn b-white', `${WA_ICO}Chamar no WhatsApp`)}
        <a class="btn b-ghost" href="#servicos" data-local="final">Ver os serviços</a>
      </div>
    </div>
    ${MARCA_GRANDE}
  </div>
</section>`;
  return layout({
    ...opts, pagina: 'home', caminho: '/', corpo,
    titulo: 'Vektor | Sites, SEO, sistemas e automações em São Paulo',
    desc: 'Sites que aparecem no Google, sistemas e automações para pequenas e médias empresas. Orçamento em até 4 horas, com preço fechado. Fale no WhatsApp.',
    jsonld: ld({ '@graph': [EMPRESA, { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: `${SITE.url}/`, name: 'Vektor', inLanguage: 'pt-BR', publisher: { '@id': `${SITE.url}/#empresa` } }] }),
    scripts: [opts.assets.home]
  });
}

/* ---------- Página de cada serviço ---------- */
export function servico(id, opts) {
  const s = S[id], msg = msgDe(id);
  const ficha = s.ficha || [['Investimento', s.preco], ['Prazo', s.prazo], ['Orçamento', 'em até 4 horas'], ['Suporte', '30 dias após a entrega'], ['Pagamento', '50% no início, 50% na entrega']];
  const proj = PROJETOS.filter(p => p.sv.includes(id));
  const corpo = `<section class="s-hero">
  <div class="txt">
    <p class="crumb"><a href="/">Início</a> / <a href="/#servicos">Serviços</a> / ${esc(s.nome)}</p>
    <h1>${esc(s.titulo)}</h1>
    <p class="sub">${esc(s.lead)}</p>
    <div class="ctas">${wa(msg, 'topo', 'btn b-blue', `${WA_ICO}Pedir orçamento no WhatsApp`)}<a class="btn b-line" href="#incluso" data-local="topo">Ver o que está incluso</a></div>
  </div>
  <aside class="sheet">
    <span class="ic">${ico(id)}</span>
    <h2>${esc(s.nome)}</h2>
    <dl>${ficha.map(([t, d], i) => `<dt>${esc(t)}</dt><dd${i === 0 ? ' class="price"' : ''}>${esc(d)}</dd>`).join('')}</dl>
    ${wa(msg, 'ficha', 'btn b-white', `${WA_ICO}Falar no WhatsApp`)}
  </aside>
</section>

<section class="band" data-secao="hoje-e-depois"><div class="in">
  <h2 style="max-width:20ch">O que muda no dia a dia da sua empresa.</h2>
  <div class="ba" data-go>
    <div class="before"><h3>Hoje</h3><ul>${s.antes.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="after"><h3>Com a Vektor</h3><ul>${s.depois.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
  </div>
</div></section>
${s.planos ? `
<section class="band" style="padding-top:0" data-secao="formatos"><div class="in">
  <h2>Escolha o formato.</h2>
  <div class="plans">${s.planos.map(p => `<div class="plan"><h3>${esc(p.n)}</h3><p class="p">${esc(p.p)}</p><p class="t">${esc(p.t)}</p><p>${esc(p.d)}</p></div>`).join('')}</div>
</div></section>
` : ''}
<section class="band black" id="incluso" data-secao="incluso"><div class="in">
  <h2>O que está incluso.</h2>
  <ul class="incl">${s.inclui.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
</div></section>

<section class="band" data-secao="para-quem"><div class="in">
  <h2>Para quem é.</h2>
  <div class="uses">${s.ideal.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
</div></section>
${proj.length ? `
<section class="band black" data-secao="projetos"><div class="in">
  <h2>Na prática.</h2>
  <p class="sub">Projetos da Vektor com este serviço.</p>
  <div class="projs" data-go style="margin-top:40px">
    ${projetos(proj, 'projetos')}
  </div>
  ${faixaInsta('projetos')}
</div></section>
` : ''}${s.extras ? `
<section class="band" data-secao="extras"><div class="in">
  <h2>Quer o pacote completo?</h2>
  <p class="sub">Serviços que você pode somar ao seu site.</p>
  <div class="plans">${s.extras.map(([n, d, p]) => `<div class="plan"><h3>${esc(n)}</h3><p class="p">${esc(p)}</p><p>${esc(d)}</p></div>`).join('')}</div>
</div></section>
` : ''}${s.calc ? `
<section class="band" style="padding-top:0" data-secao="calculadora"><div class="in">
  <div class="calc">
    <div><h2>Quanto custa manter um atendente com IA?</h2><p class="sub">Veja o custo mensal linha por linha, antes de contratar.</p></div>
    <a class="btn b-white" href="${SITE.calculadora}" target="_blank" rel="noopener" data-local="calculadora">Abrir a calculadora</a>
  </div>
</div></section>
` : ''}
<section class="band black" data-secao="como-funciona"><div class="in">
  <h2>Como funciona.</h2>
  <p class="sub">Quatro passos, sem burocracia.</p>
  ${ROTA(s.dev || 'Prazo fechado no orçamento', s.fim ? 'Acompanhamento' : 'Entrega e suporte', s.fim || '30 dias de suporte', s.fimTxt || 'Colocamos no ar, ensinamos a usar e seguimos junto depois da entrega.')}
</div></section>

<section class="band" data-secao="perguntas"><div class="in faq-wrap">
  <div>
    <h2>Perguntas sobre ${esc(minusc(s.nome))}.</h2>
    <p class="sub">Ficou alguma dúvida? Chama no WhatsApp que a gente responde.</p>
    <div class="ctas">${wa(msg, 'perguntas', 'btn b-blue', `${WA_ICO}Tirar dúvida no WhatsApp`)}</div>
  </div>
  ${faq(s.faq.map(f => [f.q, f.a]))}
</div></section>

<section class="band" style="padding-top:0" data-secao="outros-servicos"><div class="in">
  <h2>Outros serviços.</h2>
  <p class="sub">Tudo se conecta: comece por um e some os outros quando fizer sentido.</p>
  <ul class="others">${ORDEM.filter(k => k !== id).map(k => `<li>${svcLink(k, 'outros', '', `<i>${ico(k)}</i>${esc(S[k].nome)}`)}</li>`).join('')}</ul>
</div></section>

<section class="band blue final" id="contato" data-secao="contato">
  <div class="in wrap">
    <div>
      <h2>Vamos colocar isso para funcionar na sua empresa?</h2>
      <p class="sub">Conte o que você precisa e receba um orçamento em até 4 horas, com preço fechado e sem compromisso.</p>
      <div class="ctas">${wa(msg, 'final', 'btn b-white', `${WA_ICO}Chamar no WhatsApp`)}</div>
    </div>
    ${MARCA_GRANDE}
  </div>
</section>`;
  const [desc, preco] = META[id];
  const caminho = `/servicos/${id}`;
  return layout({
    ...opts, pagina: 'servico', servico: id, caminho, corpo, waMsg: msg,
    titulo: `${s.nome} para pequenas empresas | Vektor`, desc,
    jsonld: ld({ '@graph': [
      { '@type': 'Service', name: s.nome, serviceType: s.nome, description: desc, url: SITE.url + caminho, areaServed: { '@type': 'Country', name: 'Brasil' },
        provider: { '@type': 'ProfessionalService', '@id': `${SITE.url}/#empresa`, name: SITE.nome, url: `${SITE.url}/` },
        ...(preco ? { offers: { '@type': 'Offer', priceCurrency: 'BRL', price: String(preco), description: `A partir de R$ ${preco.toLocaleString('pt-BR')}` } } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${SITE.url}/#servicos` },
        { '@type': 'ListItem', position: 3, name: s.nome, item: SITE.url + caminho }] }
    ] })
  });
}

/* ---------- Privacidade e página não encontrada ---------- */
export function privacidade(opts) {
  const corpo = `<section class="band doc" data-secao="privacidade"><div class="in">
  <p class="crumb"><a href="/">Início</a> / Privacidade</p>
  <h1>Política de privacidade</h1>
  <p class="sub">Atualizada em 21 de dezembro de 2026. Escrita em português claro, como o resto do site.</p>

  <h2>Quem somos</h2>
  <p>A Vektor cria sites, sistemas, integrações e automações para pequenas e médias empresas, em São Paulo, SP. Para falar sobre os seus dados, chame no WhatsApp ${SITE.waTexto}.</p>

  <h2>Que dados usamos</h2>
  <p><b>Quando você chama no WhatsApp:</b> usamos o que você mesmo envia, como nome, telefone e a sua mensagem, só para responder e preparar o seu orçamento.</p>
  <p><b>Medição de visitas:</b> usamos o Google Analytics para saber quais páginas são visitadas, quais botões são clicados, o tipo de aparelho e a cidade aproximada. Isso nos mostra o que ajuda e o que precisa melhorar no site. Não usamos esses dados para identificar você pelo nome.</p>

  <h2>Cookies</h2>
  <p>Os cookies do Google Analytics só são gravados depois que você clica em Aceitar. Se recusar, o site funciona do mesmo jeito, e o Google recebe no máximo avisos anônimos de visita, sem cookies e sem nada que identifique o seu aparelho. Você pode mudar a escolha quando quiser em “Preferências de cookies”, no rodapé.</p>

  <h2>Com quem compartilhamos</h2>
  <p>Não vendemos nem alugamos dados. Os dados de medição ficam guardados pelo Google, que segue a própria <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener">política de privacidade</a>. As conversas de WhatsApp seguem as regras do WhatsApp.</p>

  <h2>Seus direitos</h2>
  <p>Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para ver, corrigir ou apagar os seus dados a qualquer momento. É só chamar no WhatsApp.</p>
</div></section>`;
  return layout({ ...opts, pagina: 'privacidade', caminho: '/privacidade', corpo,
    titulo: 'Política de privacidade | Vektor',
    desc: 'Como a Vektor usa os seus dados e os cookies do site, em português claro.' });
}

export function naoEncontrada(opts) {
  const corpo = `<section class="band nf" data-secao="nao-encontrada"><div class="in">
  <h1>Esta página não existe mais.</h1>
  <p class="sub">O endereço pode ter mudado. Escolha um serviço abaixo ou fale direto com a gente.</p>
  <div class="ctas">${wa(MSG, 'nao-encontrada', 'btn b-blue', `${WA_ICO}Chamar no WhatsApp`)}<a class="btn b-line" href="/">Ir para o início</a></div>
  <ul class="others">${ORDEM.map(k => `<li>${svcLink(k, 'nao-encontrada', '', `<i>${ico(k)}</i>${esc(S[k].nome)}`)}</li>`).join('')}</ul>
</div></section>`;
  return layout({ ...opts, pagina: 'nao-encontrada', caminho: '/404', corpo, indexar: false,
    titulo: 'Página não encontrada | Vektor',
    desc: 'Esta página não existe mais. Veja os serviços da Vektor ou fale no WhatsApp.' });
}
