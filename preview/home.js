/* Vektor — vitrine animada do hero */
{
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const show = document.getElementById('show');
const wires = document.getElementById('wires');
const win = show.querySelector('.win'), dash = show.querySelector('.dash'), phone = show.querySelector('.phone');

/* Fios entre o site, o painel e o celular */
function drawWires() {
  const W = show.clientWidth, H = show.clientHeight, r = 14;
  wires.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const box = e => ({ l: e.offsetLeft, t: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight });
  const a = box(win), b = box(dash), c = box(phone);
  const x1 = a.l + a.w * .3, ya = a.t + a.h, yb = c.t + c.h * .74;
  const w1 = `M${x1} ${ya} V${yb - r} Q${x1} ${yb} ${x1 + r} ${yb} H${c.l}`;
  const x2 = c.l + c.w * .62, w2 = `M${x2} ${c.t} V${b.t + b.h}`;
  const paths = [w1];
  if (c.t - (b.t + b.h) > 10) paths.push(w2);
  wires.innerHTML = paths.map(d =>
    `<path class="w" pathLength="100" d="${d}"/><path class="wp" pathLength="100" d="${d}"/><path class="wp b" pathLength="100" d="${d}"/>`
  ).join('') + `<circle cx="${x1}" cy="${ya}" r="4"/><circle cx="${c.l}" cy="${yb}" r="4"/>`
    + (paths.length > 1 ? `<circle cx="${x2}" cy="${b.t + b.h}" r="4"/><circle cx="${x2}" cy="${c.t}" r="4"/>` : '');
}
const showObs = new ResizeObserver(drawWires);
showObs.observe(show);

if (!reduz) {
  /* Conversa do agente de IA, em ciclo */
  const msgs = document.getElementById('msgs');
  const CONVERSA = [
    ['c', 'Oi! Queria agendar uma avaliação.'],
    ['a', 'Oi! Tenho quinta às 14h ou sexta às 10h. Qual fica melhor?'],
    ['c', 'Quinta às 14h.'],
    ['a', 'Agendado! Te mando um lembrete na véspera.', 'Avaliação agendada pela IA']
  ];
  let ativo = true, timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const bolha = (k, txt) => { const p = document.createElement('p'); p.className = k; p.textContent = txt; msgs.append(p); return p; };
  function conversa() {
    msgs.textContent = '';
    let t = 700;
    CONVERSA.forEach(([k, txt, evento]) => {
      if (k === 'a') {
        later(() => { const d = bolha('t', ''); d.innerHTML = '<i></i><i></i><i></i>'; }, t);
        t += 1300;
        later(() => { msgs.querySelector('.t')?.remove(); bolha('a', txt); if (evento) push(evento, false); }, t);
        t += 1500;
      } else {
        later(() => bolha('c', txt), t);
        t += 1100;
      }
    });
    later(conversa, t + 2600);
  }

  /* Painel: eventos chegando e contador de contatos */
  const evts = document.getElementById('evts'), leads = document.getElementById('leads');
  const EVENTOS = [['Novo lead pelo site', true], ['Cliente salvo no CRM'], ['Orçamento enviado'], ['Novo lead pelo site', true], ['Lembrete enviado no WhatsApp'], ['Pedido sincronizado com o ERP']];
  let n = 0, total = 12;
  function push(txt, lead) {
    evts.querySelectorAll('small').forEach((s, i) => s.textContent = ['1 min', '3 min', '6 min', '9 min'][i] || '');
    const li = document.createElement('li'); li.className = 'nw';
    const i = document.createElement('i'), b = document.createElement('b'), s = document.createElement('small');
    b.textContent = txt; s.textContent = 'agora'; li.append(i, b, s);
    evts.prepend(li);
    while (evts.children.length > 3) evts.lastElementChild.remove();
    if (lead) { total++; leads.textContent = total; leads.classList.remove('bump'); void leads.offsetWidth; leads.classList.add('bump'); }
  }
  let evTimer = 0;
  const evLoop = () => { const [t, l] = EVENTOS[n++ % EVENTOS.length]; push(t, l); evTimer = setTimeout(evLoop, 2900); };

  /* Só anima enquanto o hero está na tela */
  const heroObs = new IntersectionObserver(es => {
    const vis = es[0].isIntersecting;
    if (vis && !ativo) { ativo = true; conversa(); evTimer = setTimeout(evLoop, 1800); }
    if (!vis && ativo) { ativo = false; timers.forEach(clearTimeout); timers = []; clearTimeout(evTimer); }
  });
  ativo = false;
  heroObs.observe(show);
}
}
