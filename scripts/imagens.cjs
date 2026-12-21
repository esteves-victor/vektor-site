/* Vektor — gera os ícones e a imagem de compartilhamento em static/.
   Rode só quando mudar o visual: node scripts/imagens.cjs (precisa do Playwright instalado). */
const { chromium } = require('playwright');
const { readFileSync } = require('fs');
const { join } = require('path');
const st = join(__dirname, '..', 'static');
const fav = readFileSync(join(st, 'favicon.svg'), 'utf8');

const og = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@800&family=Funnel+Sans:wght@500;600&family=Space+Mono:wght@700&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;display:grid;grid-template-columns:660px 540px;font-family:'Funnel Sans';background:#fff;color:#000}
.t{padding:64px 56px 56px 72px;display:flex;flex-direction:column}
.logo{display:flex;align-items:center;gap:14px;font:700 26px 'Space Mono';letter-spacing:.08em}
.logo svg{width:44px;height:44px}
h1{font:800 64px/1.02 'Funnel Display';letter-spacing:-.03em;margin-top:auto}
p{margin-top:26px;font-size:24px;font-weight:600;color:#0057FF}
.s{position:relative;background:#0057FF;background-image:radial-gradient(circle,rgba(255,255,255,.18) 1.6px,transparent 2px);background-size:30px 30px}
.s svg{position:absolute;inset:40px}
</style></head><body>
<div class="t">
  <div class="logo"><svg viewBox="0 0 26 26" fill="none"><rect x=".75" y=".75" width="24.5" height="24.5" rx="4" stroke="#000" stroke-width="1.4"/><path d="M6 18L10.5 8.5L15 14L18.5 8.5" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18.5" cy="8.5" r="2" fill="#0057FF"/></svg>VEKTOR</div>
  <h1>Sites, sistemas e automações que fazem sua empresa vender mais.</h1>
  <p>vektordev.com.br</p>
</div>
<div class="s"><svg viewBox="0 0 600 600" width="460" height="550" preserveAspectRatio="xMidYMid meet">
  <path d="M80 470L238 170L397 344L520 170" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="80" cy="470" r="15" fill="#0057FF" stroke="#fff" stroke-width="6"/><circle cx="238" cy="170" r="15" fill="#0057FF" stroke="#fff" stroke-width="6"/><circle cx="397" cy="344" r="15" fill="#0057FF" stroke="#fff" stroke-width="6"/>
  <circle cx="520" cy="170" r="44" fill="none" stroke="#00D4FF" stroke-width="3" opacity=".5"/><circle cx="520" cy="170" r="24" fill="#00D4FF"/>
</svg></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(og, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(st, 'og.png') });
  for (const [nome, lado] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
    const q = await b.newPage({ viewport: { width: lado, height: lado } });
    await q.setContent(`<style>*{margin:0}svg{display:block;width:${lado}px;height:${lado}px}</style>${fav.replace('rx="5.5"', nome.startsWith('apple') ? 'rx="0"' : 'rx="5.5"')}`);
    await q.screenshot({ path: join(st, nome), omitBackground: !nome.startsWith('apple') });
  }
  await b.close();
  console.log('Imagens geradas em static/.');
})();
