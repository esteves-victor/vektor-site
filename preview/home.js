/* Vektor — home: o diagrama azul se monta, peça por peça, conforme a pessoa rola */
{
const net = document.getElementById('net');
const now = document.getElementById('now');
const bars = [...document.querySelectorAll('.bar6 i')];
const steps = [...document.querySelectorAll('#steps .step')];
const { ICONS } = window.VK;

/* Cada peça entra no passo em que aparece na história */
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
const EDGES = [
  { d: 'M146 100H254', s: 1 },
  { d: 'M346 100H454', s: 2 },
  { d: 'M500 194V274', s: 3 },
  { d: 'M454 320H346', s: 4 },
  { d: 'M254 320H146', s: 4 },
  { d: 'M300 414V494', s: 5 },
  { d: 'M346 540H454', s: 5 },
  { d: 'M254 540H146', s: 6 }
];
const NOW = [
  'Sua empresa, peça por peça',
  'Cliente encontra o seu site no Google',
  'Mais contatos chegando no WhatsApp',
  'O pedido entra no seu sistema',
  'Financeiro e planilha atualizados sozinhos',
  'Confirmação e cobrança no automático',
  'Laudos e documentos prontos sozinhos'
];

/* Linhas primeiro, para as caixas ficarem por cima */
net.innerHTML =
  EDGES.map(e => `<g class="ed" data-s="${e.s}"><path class="e" d="${e.d}"/><path class="el" pathLength="100" d="${e.d}"/><path class="ep" pathLength="100" d="${e.d}"/></g>`).join('') +
  NODES.map(n => `<g class="nd" data-s="${n.s}">
    <g class="pl"><rect class="bx" x="${n.x - 46}" y="${n.y - 46}" width="92" height="92" rx="18"/><g class="ig" transform="translate(${n.x - 22} ${n.y - 22}) scale(1.83)">${ICONS[n.i]}</g></g>
    <rect class="halo" x="${n.x - 46}" y="${n.y - 46}" width="92" height="92" rx="18"/>
    <text x="${n.x}" y="${n.y + 78}">${n.t}</text>
  </g>`).join('');

const parts = [...net.querySelectorAll('.nd,.ed')];
let atual = -1;

function set(k) {
  if (k === atual) return;
  const subiu = k > atual;
  atual = k;
  parts.forEach(p => {
    const s = +p.dataset.s, liga = s <= k;
    if (liga && !p.classList.contains('on') && subiu && p.classList.contains('nd')) {
      p.classList.add('new');
      setTimeout(() => p.classList.remove('new'), 950);
    }
    p.classList.toggle('on', liga);
  });
  bars.forEach((b, i) => b.classList.toggle('on', i < k));
  steps.forEach((st, i) => st.classList.toggle('on', i + 1 === k));
  now.textContent = NOW[k];
}

/* O passo ativo é o último cujo título já passou da linha de leitura.
   No celular o painel fica preso no alto, então a linha de leitura desce. */
let pend = false;
function medir() {
  pend = false;
  const linha = innerHeight * (innerWidth <= 1000 ? .86 : .62);
  let k = 0;
  steps.forEach((st, i) => { if (st.querySelector('h3').getBoundingClientRect().top < linha) k = i + 1; });
  set(k);
}
const pedir = () => { if (!pend) { pend = true; requestAnimationFrame(medir); } };
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
medir();
}
