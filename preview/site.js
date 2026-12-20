/* Vektor — partes comuns: menu, ícones e o circuito que desce pela página */
{
const NS = 'http://www.w3.org/2000/svg';
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Ícones dos serviços */
const ICONS = {
  sites: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M6.5 6.5h.01M9 6.5h.01M7 13h7M7 16h4"/>',
  sistemas: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 16v-3M11 16V9.5M14.5 16v-5M18 16V8"/>',
  integracoes: '<rect x="2.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="14.5" y="13.5" width="7" height="7" rx="1.6"/><path d="M9.5 7h3.5a2 2 0 0 1 2 2v4.5M6 10.5V15a2 2 0 0 0 2 2h6.5"/><circle cx="18" cy="7" r="2"/>',
  automacao: '<path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3L19.5 9"/><path d="M19.5 4.5V9H15"/><path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4.5 15"/><path d="M4.5 19.5V15H9"/><path d="M10.5 9.5l4 2.5-4 2.5z"/>',
  ia: '<path d="M4 6a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6v8a2.5 2.5 0 0 1-2.5 2.5H10L5.5 20.5v-4A2.5 2.5 0 0 1 4 14z"/><path d="M12 6.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/>',
  digitalizacao: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M3.5 13.5h17"/><path d="M10 17.5h5M10 9.5h2"/>'
};
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ''}</svg>`;
const fillIcons = () => document.querySelectorAll('[data-ico]').forEach(e => { if (!e.firstChild) e.innerHTML = ico(e.dataset.ico); });

/* Menu */
const topo = document.querySelector('.nav');
const onScroll = () => topo.classList.toggle('solid', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* Circuito: uma linha desce pela página e se conecta em cada bloco marcado com data-port */
const main = document.querySelector('main');
const svg = document.createElementNS(NS, 'svg');
svg.setAttribute('class', 'circuit'); svg.setAttribute('aria-hidden', 'true');
main.prepend(svg);
const add = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); svg.append(e); return e; };

let ports = [], vias = [], busX = 0, y0 = 0, y1 = 0, cur = 0, target = 0, raf = 0, lit, flow, head, ring;

function anchorY(el, mr) {
  const sel = el.dataset.port;
  const a = (sel && el.querySelector(sel)) || el;
  const r = a.getBoundingClientRect();
  let off = r.height / 2;
  if (/^(H1|H2|H3|B|P)$/.test(a.tagName)) {
    const cs = getComputedStyle(a);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.1;
    off = Math.min(lh / 2, r.height / 2);
  }
  return r.top - mr.top + off;
}

function layout() {
  const mr = main.getBoundingClientRect();
  const W = main.clientWidth, H = main.offsetHeight, mob = innerWidth < 760;
  svg.textContent = '';
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.style.height = H + 'px';
  const els = [...document.querySelectorAll('main [data-port]')].filter(e => e.offsetParent);
  if (!els.length) return;
  ports = els.map(el => {
    el.classList.add('pt');
    const y = anchorY(el, mr);
    el.style.setProperty('--dy', (y - (el.getBoundingClientRect().top - mr.top)) + 'px');
    return { el, x: el.getBoundingClientRect().left - mr.left - 12, y };
  });
  busX = Math.round(Math.min(...ports.map(p => p.x)) - (mob ? 12 : 30));
  y0 = ports[0].y; y1 = ports[ports.length - 1].y;

  add('line', { class: 'track', x1: busX, y1: y0, x2: busX, y2: y1 });

  /* pequenas derivações decorativas ao longo do barramento */
  vias = [];
  const step = mob ? 170 : 210, len = mob ? 8 : 16;
  for (let y = y0 + step * .6; y < y1 - 40; y += step) {
    if (ports.some(p => Math.abs(p.y - y) < 46)) continue;
    const side = -1, dx = len * side;
    const stub = add('path', { class: 'stub', d: `M${busX} ${y} h${dx} v${12}` });
    const via = add('circle', { class: 'via', cx: busX + dx, cy: y + 16, r: 3.2 });
    vias.push({ y, stub, via });
  }

  /* ramificações até cada bloco */
  ports.forEach(p => {
    const d = `M${busX} ${p.y} H${p.x}`;
    add('path', { class: 'br', d });
    p.br = add('path', { class: 'br-lit', d, pathLength: 100 });
    p.jn = add('circle', { class: 'jn', cx: busX, cy: p.y, r: 5 });
  });

  lit = add('line', { class: 'lit', x1: busX, y1: y0, x2: busX, y2: y0 });
  flow = add('line', { class: 'flow', x1: busX, y1: y0, x2: busX, y2: y0 });
  ring = add('circle', { class: 'ring', cx: busX, cy: y0, r: 6 });
  head = add('circle', { class: 'head', cx: busX, cy: y0, r: 5 });

  cur = reduz ? y1 : Math.min(Math.max(cur, y0), y1);
  measure(); paint();
}

function measure() {
  const top = main.getBoundingClientRect().top;
  target = Math.min(Math.max(innerHeight * .64 - top, y0), y1);
  if (reduz) cur = y1;
}

function paint() {
  lit.setAttribute('y2', cur); flow.setAttribute('y2', cur);
  head.setAttribute('cy', cur); ring.setAttribute('cy', cur);
  ports.forEach(p => {
    const on = cur >= p.y - .5;
    p.br.classList.toggle('on', on); p.jn.classList.toggle('on', on); p.el.classList.toggle('live', on);
  });
  vias.forEach(v => { const on = cur >= v.y; v.stub.classList.toggle('on', on); v.via.classList.toggle('on', on); });
}

function tick() {
  const d = target - cur;
  cur = Math.abs(d) < .5 ? target : cur + d * .09;
  paint();
  raf = Math.abs(target - cur) > .5 ? requestAnimationFrame(tick) : 0;
}
function onMove() { measure(); if (!raf) raf = requestAnimationFrame(tick); }

let lt = 0;
const relayout = () => { clearTimeout(lt); lt = setTimeout(() => { layout(); onMove(); }, 60); };
const mainObs = new ResizeObserver(relayout);

window.VK = { ico, fillIcons, relayout };
fillIcons();
document.fonts.ready.then(() => {
  layout();
  addEventListener('scroll', onMove, { passive: true });
  addEventListener('resize', relayout);
  mainObs.observe(main);
  setTimeout(onMove, 350);
});
}
