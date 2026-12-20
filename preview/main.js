{
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';

/* Navegação */
const topo = document.querySelector('.nav');
const onScroll = () => topo.classList.toggle('solid', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* Diagrama de integração do hero */
const net = document.getElementById('net');
const HUB = { x: 320, y: 300 };
const NODES = [
  { id: 'site', t: 'Site', x: 112, y: 96, dir: 'in' },
  { id: 'zap', t: 'WhatsApp', x: 470, y: 66, dir: 'in' },
  { id: 'ia', t: 'Agente IA', x: 588, y: 240, dir: 'out' },
  { id: 'crm', t: 'CRM', x: 560, y: 452, dir: 'out' },
  { id: 'erp', t: 'ERP', x: 352, y: 552, dir: 'out' },
  { id: 'pla', t: 'Planilha', x: 104, y: 478, dir: 'in' },
  { id: 'mail', t: 'E-mail', x: 52, y: 286, dir: 'out' }
];
const EXTRA = [['zap', 'ia'], ['pla', 'erp']];

const curve = (a, b, bend) => {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  const cx = mx - dy / len * bend, cy = my + dx / len * bend;
  return `M${a.x} ${a.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
};

function drawNet() {
  const small = net.clientWidth < 520;
  const fs = small ? 26 : 16, k = small ? .8 : 1;
  const pos = NODES.map(n => ({ ...n, x: HUB.x + (n.x - HUB.x) * k, y: HUB.y + (n.y - HUB.y) * (small ? .92 : 1) }));
  const byId = Object.fromEntries(pos.map(n => [n.id, n]));
  let edges = '', nodes = '';
  pos.forEach((n, i) => {
    const d = n.dir === 'in' ? curve(n, HUB, i % 2 ? 36 : -36) : curve(HUB, n, i % 2 ? 36 : -36);
    const s = (2.2 + (i % 3) * .5).toFixed(1);
    edges += `<g class="eg" data-n="${n.id}"><path class="e" pathLength="100" d="${d}" style="--d:${(.25 + i * .08).toFixed(2)}s"/>`
      + `<path class="p" pathLength="100" d="${d}" style="--s:${s}s;--o:-${(i * .37).toFixed(2)}s"/>`
      + `<path class="p" pathLength="100" d="${d}" style="--s:${s}s;--o:-${(i * .37 + s / 2).toFixed(2)}s"/></g>`;
    nodes += `<g class="n" data-n="${n.id}" style="--d:${(.55 + i * .08).toFixed(2)}s"><rect/><circle r="${small ? 5 : 3.5}"/><text font-size="${fs}">${n.t}</text></g>`;
  });
  EXTRA.forEach(([a, b], j) => {
    const d = curve(byId[a], byId[b], j ? -60 : 60);
    edges += `<g class="eg" data-n="${a} ${b}"><path class="e" pathLength="100" d="${d}" style="--d:${(.9 + j * .1).toFixed(2)}s"/>`
      + `<path class="p" pathLength="100" d="${d}" style="--s:3.4s;--o:-${(j * 1.3).toFixed(1)}s"/></g>`;
  });
  const hub = `<g class="hub" transform="translate(${HUB.x} ${HUB.y})">
    <circle class="ring" r="58"/><circle class="ring r2" r="58"/>
    <rect class="core" x="-50" y="-50" width="100" height="100" rx="18"/>
    <path class="mark" d="M-27 22L-8-17L10 7L24-17"/><circle class="dot" cx="24" cy="-17" r="7"/></g>`;
  net.innerHTML = edges + hub + nodes;

  net.querySelectorAll('.n').forEach(g => {
    const n = byId[g.dataset.n], t = g.querySelector('text'), r = g.querySelector('rect'), c = g.querySelector('circle');
    const w = t.getComputedTextLength() + fs * 2.6, h = fs * 2.4;
    const x = Math.min(Math.max(n.x, w / 2 + 2), 640 - w / 2 - 2);
    t.setAttribute('x', x + fs * .45); t.setAttribute('y', n.y);
    r.setAttribute('x', x - w / 2); r.setAttribute('y', n.y - h / 2);
    r.setAttribute('width', w); r.setAttribute('height', h); r.setAttribute('rx', h / 2);
    c.setAttribute('cx', x - w / 2 + fs * 1.05); c.setAttribute('cy', n.y);
    const hot = on => {
      net.classList.toggle('focus', on);
      g.classList.toggle('hot', on);
      net.querySelectorAll('.eg').forEach(e => e.classList.toggle('hot', on && e.dataset.n.split(' ').includes(n.id)));
    };
    g.addEventListener('pointerenter', () => hot(true));
    g.addEventListener('pointerleave', () => hot(false));
  });
}
let lastSmall = null;
const netObs = new ResizeObserver(() => {
  const small = net.clientWidth < 520;
  if (small !== lastSmall) { lastSmall = small; drawNet(); }
});
document.fonts.ready.then(() => { drawNet(); lastSmall = net.clientWidth < 520; netObs.observe(net); });

/* Serviços: troca de tela, automática até a pessoa interagir */
const box = document.getElementById('svcs');
const items = [...box.querySelectorAll('.svc')], scenes = [...box.querySelectorAll('.scene')];
const addr = document.getElementById('addr');
let cur = 0, manual = false, hovering = false, visible = false, timer = 0;
function tick() {
  if (manual) return;
  if (!hovering && visible) show((cur + 1) % items.length); else timer = setTimeout(tick, 800);
}
function show(i) {
  cur = i;
  clearTimeout(timer);
  if (!manual) timer = setTimeout(tick, 5200);
  items.forEach((b, k) => { b.classList.remove('on'); b.setAttribute('aria-selected', k === i); });
  scenes.forEach(s => s.classList.remove('on'));
  void box.offsetWidth;
  items[i].classList.add('on'); scenes[i].classList.add('on');
  addr.textContent = items[i].dataset.k;
}
items.forEach((b, i) => {
  b.addEventListener('click', () => { manual = true; box.classList.add('manual'); show(i); });
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && i !== cur) { manual = true; box.classList.add('manual'); show(i); } });
  b.addEventListener('keydown', e => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); const j = (cur + k + items.length) % items.length; manual = true; box.classList.add('manual'); show(j); items[j].focus(); }
  });
});
box.addEventListener('pointerenter', () => hovering = true);
box.addEventListener('pointerleave', () => { hovering = false; });
const svcObs = new IntersectionObserver(es => es.forEach(e => {
  visible = e.isIntersecting;
  if (visible && !manual) show(cur);
}), { threshold: .35 });
svcObs.observe(box);
if (reduz) { manual = true; box.classList.add('manual'); }

/* Terminal da automação */
const log = document.getElementById('log');
const ROWS = [
  [0, 'webhook', 'POST /pedidos  formulário do site'],
  [86, 'valida', 'cliente, endereço e itens conferidos'],
  [187, 'erp', 'pedido #{n} criado'],
  [126, 'estoque', '3 itens reservados'],
  [349, 'ia', 'resumo do pedido enviado à equipe'],
  [146, 'whatsapp', 'confirmação enviada ao cliente'],
  [3, 'ok', 'fluxo concluído em {t} s']
];
let pedido = 4821, base = (9 * 3600 + 14 * 60 + 2) * 1000 + 118;
const stamp = ms => { const d = new Date(Date.UTC(1970, 0, 1, 0, 0, 0, ms)); return d.toISOString().slice(11, 23); };
function linha(r, t, total, isNew) {
  const p = document.createElement('p');
  if (r[1] === 'ok') p.className = 'okk';
  if (isNew) p.classList.add('new');
  const tm = document.createElement('time'); tm.textContent = stamp(t);
  const b = document.createElement('b'); b.textContent = r[1];
  const s = document.createElement('span'); s.textContent = r[2].replace('{n}', pedido).replace('{t}', (total / 1000).toFixed(2).replace('.', ','));
  p.append(tm, b, s);
  return p;
}
function rodada(anim) {
  log.textContent = '';
  const total = ROWS.reduce((a, r) => a + r[0], 0);
  let t = base, i = 0;
  const next = () => {
    if (i >= ROWS.length) {
      const c = document.createElement('p'); c.className = 'cur'; log.append(c);
      if (anim) setTimeout(() => { pedido++; base += 47000 + Math.round(Math.random() * 90000); rodada(true); }, 3200);
      return;
    }
    t += ROWS[i][0];
    log.append(linha(ROWS[i], t, total, anim));
    i++;
    if (anim) setTimeout(next, i === 1 ? 500 : 380 + Math.random() * 260); else next();
  };
  next();
}
rodada(false);
if (!reduz) {
  let started = false;
  const logObs = new IntersectionObserver(es => { if (es[0].isIntersecting && !started) { started = true; rodada(true); } }, { threshold: .4 });
  logObs.observe(log);
}

/* Processo: a linha se desenha quando a seção aparece */
const route = document.getElementById('route');
const routeObs = new IntersectionObserver(es => { if (es[0].isIntersecting) { route.classList.add('go'); routeObs.disconnect(); } }, { threshold: .4 });
routeObs.observe(route);

/* Projetos: brilho segue o mouse */
document.querySelectorAll('.cases article').forEach(a => a.addEventListener('pointermove', e => {
  const r = a.getBoundingClientRect(); a.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
}));
}
