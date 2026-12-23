/* Vektor — menu, animações que acontecem ao aparecer na tela, aviso de cookies e medição */
{
const corpo = document.body;
const PAGINA = corpo.dataset.pagina;
const SERVICO = corpo.dataset.servico;

/* ---------- Medição ----------
   Cada evento vai para o Google Analytics com a página e, nas páginas de serviço, o serviço.
   Eventos: whatsapp_click, servico_click, projeto_site_click, projeto_instagram_click, calculadora_click, faq_open,
   menu_click, instagram_click, linkedin_click, link_externo, secao_vista, diagrama_passo. */
const ev = (nome, dados = {}) => {
  if (typeof gtag !== 'function') return;
  gtag('event', nome, { pagina_tipo: PAGINA, ...(SERVICO ? { servico_pagina: SERVICO } : {}), ...dados });
};

document.addEventListener('click', e => {
  const el = e.target.closest('a, summary');
  if (!el) return;
  const local = el.dataset.local || el.closest('[data-secao]')?.dataset.secao || (el.closest('.nav') ? 'menu' : el.closest('.foot') ? 'rodape' : 'outro');
  if (el.tagName === 'SUMMARY') {
    if (!el.parentElement.open) ev('faq_open', { pergunta: el.textContent.trim().slice(0, 100) });
  } else if (el.hasAttribute('data-wa')) {
    ev('whatsapp_click', { local, servico: SERVICO || 'geral' });
  } else if (el.dataset.svc) {
    ev('servico_click', { servico: el.dataset.svc, local });
  } else if (el.dataset.projeto) {
    ev(el.dataset.destino === 'instagram' ? 'projeto_instagram_click' : 'projeto_site_click', { projeto: el.dataset.projeto });
  } else if (el.dataset.social) {
    ev(el.dataset.social + '_click', { local });
  } else if (el.href && el.href.includes('calculadora.')) {
    ev('calculadora_click', { local });
  } else if (el.closest('#menu')) {
    ev('menu_click', { item: el.textContent.trim() });
  } else if (el.host && el.host !== location.host) {
    ev('link_externo', { destino: el.host, local });
  }
});

/* Até onde a pessoa chega: cada seção conta uma vez por visita à página */
const vistas = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  ev('secao_vista', { secao: e.target.dataset.secao });
  vistas.unobserve(e.target);
}), { rootMargin: '0px 0px -50% 0px' }); /* conta quando a seção passa do meio da tela, seja do tamanho que for */
document.querySelectorAll('[data-secao]').forEach(s => vistas.observe(s));

/* ---------- Aviso de cookies (só existe quando o Google Analytics está ligado) ---------- */
const ck = document.getElementById('ck');
if (ck) {
  let escolha = null;
  try { escolha = localStorage.getItem('vk-cookies'); } catch (e) {}
  const salvar = v => {
    try { localStorage.setItem('vk-cookies', v); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: v === 'sim' ? 'granted' : 'denied' });
    ck.hidden = true;
  };
  if (!escolha) ck.hidden = false;
  ck.querySelector('[data-ck="sim"]').addEventListener('click', () => salvar('sim'));
  ck.querySelector('[data-ck="nao"]').addEventListener('click', () => salvar('nao'));
  document.querySelectorAll('[data-cookies]').forEach(b => b.addEventListener('click', () => { ck.hidden = false; }));
}

/* ---------- Menu ---------- */
const topo = document.querySelector('.nav');
const onScroll = () => topo.classList.toggle('solid', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ---------- Como funciona: os passos ficam sobre a linha do logo, que se desenha ao aparecer ---------- */
function drawRoute(route) {
  const svg = route.querySelector('svg'), items = [...route.querySelectorAll('li')];
  if (!svg || !items.length || getComputedStyle(svg).display === 'none') return;
  const W = route.clientWidth, H = 150, ys = [128, 22, 84, 22];
  const pts = items.map((li, i) => [li.offsetLeft + 12, ys[i % 4]]);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const d = 'M' + pts.map(p => p.join(' ')).join('L');
  svg.innerHTML = `<path class="rl" d="${d}"/><path class="rlit" pathLength="100" d="${d}"/>` +
    pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === pts.length - 1 ? 15 : 11}"/>`).join('');
}
/* .route e [data-go] ganham .go quando entram na tela (uma vez só) */
const goObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('go'); goObs.unobserve(e.target); } }), { rootMargin: '0px 0px -25% 0px' });
const routeSize = new ResizeObserver(es => es.forEach(e => drawRoute(e.target)));
document.querySelectorAll('[data-go]').forEach(e => goObs.observe(e));
document.fonts.ready.then(() => document.querySelectorAll('.route').forEach(r => { drawRoute(r); routeSize.observe(r); goObs.observe(r); }));

window.VK = { ev };
}
