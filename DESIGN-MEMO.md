# Vektor — Memória de design (v1, para aprovação)

Escopo analisado: `index`, `servicos`, `portfolio`, `sobre`, `contato`, `style.css` (5 páginas, ~3 MB, quase tudo por causa de uma imagem base64 em `sobre.html`).

---

## 1. Diagnóstico: por que parece feito por IA

O site acerta quase todos os clichês de "página gerada" ao mesmo tempo:

| Sintoma | Onde aparece |
|---|---|
| Fundo quase preto + um único ciano neon (`#00d4ff`) | Todo o site |
| Fonte monoespaçada (Space Mono) em títulos, botões, menu, rótulos, preços | Todo o site |
| Rótulo em CAIXA ALTA espaçada + traço antes de cada título (`.s-label`) | Toda seção |
| Título com a palavra final em cor diferente / só contorno ("online." vazado, "Funcionando." ciano) | Hero da home, CTA |
| Numeração `01 / 02 / 03 / 04` em cards que não são uma sequência | Serviços, processo, cards |
| Cards idênticos separados por 2px, borda no hover | Home, serviços |
| Faixa de "números" que não são números: "0 processos manuais", "100% foco no cliente", "4 serviços" | Home |
| Cursor customizado (bolinha + anel) escondendo o cursor real | Todas as páginas |
| Fade-up em toda seção e em todo card (`.reveal`) | Todas as páginas |
| Grade quadriculada no fundo, ícone decorativo a 4% de opacidade, "Scroll" com linha pulsando | Home |
| Setas `→` em quase todo link, botões em caixa alta com tracking largo | Todas as páginas |
| Textos genéricos: "Resultado concreto", "Trabalho real", "Seu negócio pode ser o próximo" | Portfólio, CTAs |

### Problemas que vão além da estética

1. **Portfólio sem imagem nenhuma.** Três projetos reais (Lorrany Espaço Fest, FORMA, Lava Rápido) descritos só em texto, e um card "Seu projeto aqui" ocupando lugar de prova. É o ponto mais fraco do site para quem decide contratar.
2. **Números de portfólio que parecem inventados** ("0 conflitos de agenda", "3× velocidade vs. template", "+Local alcance geográfico"). Se não forem mensuráveis, enfraquecem a confiança.
3. **A página Sobre fala com recrutador, não com cliente.** "Analista Sênior, MuleSoft, SOAP, Oracle, Functions, Triggers" é linguagem de currículo. O dono de um salão ou de um espaço de festas quer saber: "essa pessoa resolve meu problema?". O currículo técnico vira prova de segurança, não o assunto principal.
4. **Voz inconsistente:** o menu diz "Fale Comigo" (uma pessoa), a marca é "Vektor" (estúdio), o rodapé e os textos alternam.
5. **Código:** o CSS inteiro é copiado dentro de cada HTML (o `style.css` não é usado por nenhuma página), há 49 estilos inline, comentário de desenvolvimento esquecido no HTML de `servicos.html` ("INSERIR no servicos.html…"), `@import` de fonte bloqueando renderização, sem favicon nem Open Graph, e o número do WhatsApp repetido em ~15 lugares.
6. **Acessibilidade:** `cursor: none` em todo o site, menu hambúrguer feito com `div` (não funciona por teclado), sem `:focus-visible`, texto cinza `#5a5a5a` sobre `#080808` (contraste ~2,9:1, abaixo do mínimo), corpo de texto em peso 300 a 15px.
7. **Peso:** `sobre.html` tem 2,9 MB por causa da foto embutida em base64.

---

## 2. Quem é o cliente e qual é o trabalho do site

- **Quem contrata:** dono de pequeno negócio em SP (espaço de eventos, loja de moda, lava-rápido, prestador de serviço). Não é técnico. Chega pelo celular, via Instagram ou indicação, e quer falar no WhatsApp.
- **Trabalho do site:** em menos de 30 segundos, mostrar que (a) é uma pessoa competente de verdade, (b) o preço e o prazo são claros, (c) já entregou coisas que funcionam. Fim em um clique para o WhatsApp.
- **Diferencial real que o design deve carregar:** preço fixo e publicado + prazo curto + quem faz é um engenheiro de integração sênior (a "inteligência" por trás do site simples). A palavra *vektor* é direção + intensidade: o trabalho leva o negócio do ponto "manual" ao ponto "funcionando".

---

## 3. Proposta de direção: "Planta de integração, não painel de hacker"

Em vez de estética "terminal / dev noturno", usar a linguagem de quem **desenha fluxos** (o dia a dia do Victor com MuleSoft e APIs) traduzida para papel e tinta: um caderno técnico limpo, claro, com uma linha azul que sai de um ponto e chega em outro. Claro, caloroso na escala, sério no detalhe. Isso o separa do visual "dev freelancer em dark mode" e fala a língua do dono do negócio.

### Cores (tokens)

| Nome | Hex | Uso |
|---|---|---|
| Papel | `#F3F4F1` (cinza-esverdeado muito claro, **não** creme) | Fundo geral |
| Tinta | `#101B2D` | Texto e seções invertidas |
| Vektor (ultramarino) | `#2540FF` | Única cor de ação: links, botões, a linha-vetor |
| Marca-texto | `#FFC933` | Só para preço e destaque pontual (1 por tela) |
| Traço | `#CBD1DA` | Linhas, bordas, divisores |
| Névoa | `#E6E9EE` | Superfícies secundárias |

Regras: um único azul; amarelo nunca em texto corrido; seção de contato invertida (Tinta com texto Papel). Contraste mínimo 4,5:1 em todo texto.

### Tipografia

- **Display e UI: Bricolage Grotesque** (variável: peso e largura). Títulos grandes, expressivos, em peso 600–700, tracking levemente negativo. É o personagem da página.
- **Texto longo: Source Serif 4**, 18px, entrelinha 1,6. Serifada para parágrafos da Sobre e descrições; contrasta de verdade com a grotesca.
- **Monoespaçada: só dentro do mockup do agente de IA** (trecho de conversa/código). Nunca em menu, botão, rótulo ou preço.
- Escala (razão 1,25): 14 / 18 / 22 / 28 / 40 / 56 / 88. Linha máxima de ~68 caracteres.
- **Sem caixa alta para rótulos, sem palavra isolada em outra cor/itálico nos títulos.**

### Layout

Conteúdo **alinhado à esquerda**, grade de 12 colunas, assimétrico, com muito espaço em branco. Seções separadas por espaço, não por caixa. Linhas finas só quando carregam informação (tabela de preços).

```
HERO (desktop)
┌──────────────────────────────────────────────────────────┐
│ VEKTOR                      Serviços Portfólio Sobre  [Chamar no WhatsApp] │
│                                                          │
│ Seu atendimento                  ┌───────────────┐       │
│ responde sozinho.                │ WhatsApp ▸ demo│       │
│ Sua agenda se                    │ cliente: "tem  │       │
│ organiza sozinha.                │ data dia 14?"  │       │
│                                  │ agente: "tem…" │       │
│ Sites, automações e agentes      │      │         │       │
│ de IA com preço fixo.            │      ▼         │       │
│ [Ver preços]  falar no WhatsApp  │ agenda: 14/03 ✓│       │
│                                  └───────────────┘       │
│  ──●────────────────────────────────────────●──  (linha-vetor desenha de A a B) │
└──────────────────────────────────────────────────────────┘

SERVIÇOS = lista de preços (não 4 cards)
┌──────────────────────────────────────────────────────────┐
│ Landing page          48–72 h            a partir de R$ 800  ＋ │
│ Site institucional    7–10 dias          a partir de R$ 1.500 ＋ │
│ Automação             conforme escopo    a partir de R$ 500   ＋ │
│ Agente com IA         conforme escopo    a partir de R$ 1.500 ＋ │
│   └ (expande: o que entra, o que não entra, pedir orçamento)     │
└──────────────────────────────────────────────────────────┘

PORTFÓLIO = um caso por faixa, com captura de tela real
┌──────────────────────────────────────────────────────────┐
│ [   screenshot grande, recorte de navegador   ] │ Lorrany Espaço Fest │
│                                                 │ O problema · o que foi feito · resultado │
│                                                 │ Ver o site                               │
└──────────────────────────────────────────────────────────┘
(próximo caso alterna: texto à esquerda, imagem à direita)
```

### O momento memorável (a única "ousadia")

**O hero é uma demonstração viva:** uma conversa de WhatsApp simulada em que o agente responde um cliente e a reserva aparece numa agenda ao lado, ligadas por uma **linha-vetor azul** que se desenha de um ponto ao outro. É a única animação que roda sozinha no site (uma vez, ao carregar). O resto da página fica quieto. Isso mostra o serviço em vez de descrevê-lo e dá sentido ao nome Vektor. A mesma linha reaparece como motivo discreto: sublinhado do link ativo e conector entre etapas no processo.

### Princípios

1. **Mostrar, não afirmar:** prova (telas, preços, prazos) no lugar de adjetivos.
2. **Preço é conteúdo de primeira classe:** é a característica mais rara do mercado; aparece grande, sempre em reais, com prazo ao lado.
3. **Estrutura só quando informa:** numeração apenas no processo de trabalho (que é uma sequência real); linhas apenas na tabela.
4. **Mobile primeiro:** 80% do tráfego deve vir do Instagram/WhatsApp. O CTA vira uma barra fixa "Chamar no WhatsApp" no rodapé do celular (substitui a bolinha verde flutuante).
5. **Movimento só para responder ao toque:** expandir preço, trocar filtro, hover de link. Sem fade-up por seção, sem cursor customizado.

---

## 4. Revisão do plano contra os clichês de IA

Passei a proposta pelo mesmo teste que apliquei ao site atual:

- **Papel + tinta + azul + marca-texto** — evitei fundo creme/terracota e preto/neon. O azul ultramarino é ousado mas coerente com o `--blue: #0057ff` já existente na marca, então não é uma troca arbitrária.
- **Grotesca + serifada** — para evitar "tudo mono", mas troquei a ideia inicial de repetir o par típico (serifada de alto contraste + creme): aqui a serifada é só de leitura, sem itálicos decorativos.
- **Lista de preços em vez de grade de cards** — evita o kit "cards arredondados com sombra cinza".
- **Sem eyebrows em caixa alta** — o rótulo sai e o título faz o trabalho; quando precisar situar, uso frase normal.
- **Sem números 01/02/03 em lista de serviços** — mantidos só no processo.
- **Sem faixa de estatísticas vazias** — troco por fatos verificáveis dentro do hero e dos preços (48 h, a partir de R$ 800, 30 dias de suporte).
- **Risco que mantive e quero sua opinião:** a demo no hero é um padrão conhecido em sites de produto. Aqui se justifica porque o produto vendido *é* uma conversa automatizada; se preferir algo mais autoral, a alternativa é uma tipografia gigante com a linha-vetor atravessando o título.

---

## 5. Páginas: o que muda

| Página | Mudança principal |
|---|---|
| **Home** | Hero com demo viva; lista curta de serviços com preço; 3 casos com imagem; "como funciona" em 4 passos reais (aqui sim numerado); CTA final em seção invertida. Remover faixa de estatísticas e grade de fundo. |
| **Serviços** | Tabela de preços expansível; add-ons e FAQ viram acordeão; banner da calculadora vira bloco próprio destacado (é um diferencial). Remover comentário de dev. |
| **Portfólio** | Um caso por faixa com captura de tela real, problema → solução → resultado. Remover card "Seu projeto aqui" e métricas não comprováveis. Filtros só se houver mais de 5 casos. |
| **Sobre** | Reescrever para o cliente: quem é, por que um engenheiro de integração faz seu site, como trabalha. O currículo técnico vira bloco curto de "o que sustenta o trabalho". Foto otimizada (WebP) fora do HTML. |
| **Contato** | WhatsApp como caminho principal; formulário só se você de fato recebe por ele. Seleção do tipo de projeto monta a mensagem pronta. |

---

## 6. Plano de execução

1. **Fundação:** um único `style.css` (tokens em variáveis), um `main.js`, fontes via `<link>` com `preconnect`, favicon + Open Graph, acessibilidade (foco, menu em `<button>`, `prefers-reduced-motion`), WhatsApp em um só lugar.
2. **Home** (referência visual); validar com você.
3. **Serviços → Portfólio → Sobre → Contato**, reaproveitando os componentes.
4. **Polimento:** otimizar imagens, testar em 360 / 768 / 1280 px, contraste, Lighthouse.

Cada etapa em commit separado para você aprovar ou reverter.

---

## 7. Decisões que dependem de você

1. **Você aprova a direção "claro + papel/tinta/azul"**, ou prefere manter o escuro e só refinar? (Recomendo o claro: é o que mais afasta do "visual de IA".)
2. **Capturas de tela dos 3 projetos** (Lorrany, FORMA, Lava Rápido): você me manda ou posso tirar dos sites publicados, se me passar as URLs?
3. **Números do portfólio:** quais resultados são reais e mensuráveis? Os demais eu removo.
4. **Voz:** "eu" (Victor) ou "nós" (Vektor)? Recomendo "eu", pois a pessoa é o diferencial.
5. **Foto:** a atual da Sobre serve, ou há uma melhor (fundo claro, luz natural)?
6. **Depoimentos:** os dois atuais são autênticos e autorizados? Nome completo/negócio ajuda na credibilidade.
7. Posso usar o domínio `calculadora.vektordev.com.br` como bloco destacado em Serviços? (Hoje já existe um banner.)
