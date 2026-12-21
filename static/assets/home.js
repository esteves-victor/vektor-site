/* Vektor — home: o diagrama azul se monta, peça por peça, conforme a pessoa rola */
{
const now = document.getElementById('now');
const bars = [...document.querySelectorAll('.bar6 i')];
const steps = [...document.querySelectorAll('#steps .step')];
const parts = [...document.querySelectorAll('#net .nd, #net .ed')];
const inicio = now.textContent;
let atual = -1, maior = 0;

function set(k) {
  if (k === atual) return;
  const subiu = k > atual;
  atual = k;
  parts.forEach(p => {
    const liga = +p.dataset.s <= k;
    if (liga && subiu && !p.classList.contains('on') && p.classList.contains('nd')) {
      p.classList.add('new');
      setTimeout(() => p.classList.remove('new'), 950);
    }
    p.classList.toggle('on', liga);
  });
  bars.forEach((b, i) => b.classList.toggle('on', i < k));
  steps.forEach((st, i) => st.classList.toggle('on', i + 1 === k));
  now.textContent = k ? steps[k - 1].dataset.now : inicio;
  /* Medição: até que passo da história as pessoas chegam */
  for (; maior < k; maior++) window.VK?.ev('diagrama_passo', { passo: maior + 1 });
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
