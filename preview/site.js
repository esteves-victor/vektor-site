/* Vektor — partes comuns: ícones, WhatsApp, menu e a linha do "como funciona" */
{
const ICONS = {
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
const svgIco = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ''}</svg>`;
const fillIcons = (root = document) => root.querySelectorAll('[data-ico]').forEach(e => { if (!e.firstChild) e.innerHTML = svgIco(e.dataset.ico); });

/* Links de WhatsApp: um número só, mensagem por contexto */
const WA = 'https://wa.me/5511953914167?text=';
const fillWa = (root = document) => root.querySelectorAll('[data-wa]').forEach(a => {
  a.href = WA + encodeURIComponent(a.dataset.wa || 'Olá! Vim pelo site da Vektor e quero um orçamento.');
  a.target = '_blank'; a.rel = 'noopener';
});

/* Menu */
const topo = document.querySelector('.nav');
const onScroll = () => topo.classList.toggle('solid', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* Como funciona: os passos ficam sobre a linha do logo, que se desenha ao aparecer */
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
const goObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('go'); goObs.unobserve(e.target); } }), { threshold: .35 });
const routeSize = new ResizeObserver(es => es.forEach(e => drawRoute(e.target)));
const initRoutes = (root = document) => {
  root.querySelectorAll('.route').forEach(r => { drawRoute(r); routeSize.observe(r); });
  root.querySelectorAll('.route,[data-go]').forEach(e => goObs.observe(e));
};

window.VK = { svgIco, fillIcons, fillWa, ICONS, initRoutes };
fillIcons(); fillWa();
document.fonts.ready.then(() => initRoutes());
}
