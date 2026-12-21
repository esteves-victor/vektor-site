/* Vektor — gera o site final em public/.
   A Vercel roda isto a cada publicação (veja vercel.json). Para ver no computador:
   node scripts/build.mjs  e abra a pasta public/ com um servidor local. */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, ORDEM } from '../src/dados.mjs';
import { home, servico, privacidade, naoEncontrada } from '../src/paginas.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const saida = join(raiz, 'public');
const escrever = (arquivo, conteudo) => {
  const destino = join(saida, arquivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, conteudo);
};

rmSync(saida, { recursive: true, force: true });
cpSync(join(raiz, 'static'), saida, { recursive: true });

/* ?v= muda quando o arquivo muda, então o navegador pode guardar CSS e JS por muito tempo */
const versao = f => `/assets/${f}?v=${createHash('sha1').update(readFileSync(join(raiz, 'static/assets', f))).digest('hex').slice(0, 10)}`;
const opts = {
  ga: (process.env.GA_ID || SITE.ga || '').trim(),
  assets: { css: versao('style.css'), site: versao('site.js'), home: versao('home.js') }
};

escrever('index.html', home(opts));
for (const id of ORDEM) escrever(`servicos/${id}.html`, servico(id, opts));
escrever('privacidade.html', privacidade(opts));
escrever('404.html', naoEncontrada(opts));

const hoje = new Date().toISOString().slice(0, 10);
const enderecos = ['/', ...ORDEM.map(id => `/servicos/${id}`), '/privacidade'];
escrever('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${enderecos.map(c => `  <url><loc>${SITE.url}${c}</loc><lastmod>${hoje}</lastmod></url>`).join('\n')}
</urlset>
`);
escrever('robots.txt', `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`);

console.log(`Site gerado em public/: ${enderecos.length} páginas${opts.ga ? `, Google Analytics ${opts.ga}` : ', sem Google Analytics (falta o ID)'}.`);
