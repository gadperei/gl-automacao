# Site da GL Automação — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Página única da GL Automação, escura no estilo do logo, com notebook em carrossel mostrando trabalhos e cartões de serviço em carrossel, publicada no Cloudflare e depois em glautomacao.com.br.

**Architecture:** Astro gera HTML estático. Todo o conteúdo vive em `src/data/site.ts`, validado por Zod no build. O único JS no navegador é o do carrossel (`src/scripts/carrossel.ts`, testado com happy-dom), usado pelos dois carrosséis. Imagens (foto, logo, prints) são geradas uma vez por um script e otimizadas pelo `astro:assets`.

**Tech Stack:** Astro (atual), TypeScript strict, Zod, Vitest + happy-dom, @fontsource-variable (Sora, Manrope), sharp (já vem com o Astro), Cloudflare (Workers estáticos) + GitHub.

**Spec:** `docs/superpowers/specs/2026-12-01-site-gl-automacao-design.md`

## Global Constraints

- Todo texto visível, README e erros em **português do Brasil**. Textos exatos: os da spec, seção 7.2 e 7.3.
- Visual = `.superpowers/brainstorm/256-1796135721/content/estilo-gl-final.html` (abrir no navegador). Cores: fundo `#050B1A`, azul `#2F7BFF`, ciano `#3FD0FF`, violeta `#7A5CFF`, texto `#EAF1FF`, secundário `#8FA3C7`. Títulos em Sora, texto em Manrope.
- **Nenhum endereço** (rua, número, bairro de casa, CEP, mapa) em lugar nenhum. Só "Osasco e região".
- **Nenhum número inventado.** Faixa de números = só "7 dias / para entregar um site" e "Osasco / e região".
- Telas sem trabalho de cliente levam o tipo na legenda: `exemplo` → "Exemplo: …", `projeto-proprio` → "Projeto próprio: …".
- WhatsApp: `https://wa.me/5511925995330?text=` + `encodeURIComponent('Olá! Vim pelo site da GL Automação.')`. E-mail: `glautomacaotecnologia@gmail.com`.
- Links externos: `target="_blank" rel="noopener"`.
- Carrossel: gira a cada 4000 ms; pausa com mouse em cima, foco do teclado ou toque; setas do teclado navegam; sem giro automático com `prefers-reduced-motion: reduce`.
- Página indexável (sem `noindex`).
- Ambiente: Windows; PowerShell usa `npm.cmd`/`npx.cmd`; Vitest só a partir de `C:/` maiúsculo; `git push` pode exigir a ancoragem USB.
- Git: identidade já configurada (noreply do GitHub). Commits curtos em português.

## Review Focus

1. **Quem usa só o teclado ou leitor de tela** consegue passar as telas do carrossel e o giro automático não troca a tela enquanto o foco está nele. Testes na Task 4 (`setas do teclado navegam`, `foco pausa o giro`).
2. **Pessoa com "reduzir movimento" ligado** não vê o carrossel girar sozinho. Teste na Task 4 (`sem giro com reduzir movimento`).
3. **Endereço residencial vazando** pelo HTML, pelos dados estruturados ou pela prévia do link. Teste na Task 5 (`não publica endereço`).
4. **Tela do carrossel sem imagem e sem desenho**, ou com link quebrado, no arquivo de conteúdo: o build para com mensagem clara. Teste na Task 2.
5. **Links "ver o exemplo" / "ver ao vivo"** abrem em aba nova, sem tirar a pessoa do site. Teste na Task 5 (`links externos abrem em nova aba`).

---

### Task 1: Projeto Astro, testes e repositório

**Files:** projeto Astro em `c:\Users\win\Projetos\site-gl-automacao` (a pasta já tem `docs/`, `originais/`, `.superpowers/`); `vitest.config.ts`, `tests/sanidade.test.ts`, `.gitignore`, `package.json`.

- [ ] **Step 1:** `git init -b main`; `.gitignore` com `node_modules/`, `dist/`, `.astro/`, `.superpowers/`. Commit da spec, do plano e de `originais/`.
- [ ] **Step 2:** Criar o Astro (template minimal, TS strict) numa pasta temporária e mover para a raiz (o `create astro` cria subpasta com nome aleatório; foi o que aconteceu no site-prestador). Apagar o `AGENTS.md` do template. Instalar `zod`, `@fontsource-variable/sora`, `@fontsource-variable/manrope`; dev: `vitest`, `happy-dom`.
- [ ] **Step 3:** `vitest.config.ts` com `getViteConfig` de `astro/config` e `include: ['tests/**/*.test.ts']`; `package.json`: `name: "gl-automacao"`, `private: true`, `engines.node: ">=22"`, `"test": "astro build && vitest run"`.
- [ ] **Step 4:** `tests/sanidade.test.ts` (`1 + 1 === 2`). Rodar `npm test` a partir de `C:/Users/win/Projetos/site-gl-automacao` → build ok, 1 teste passando.
- [ ] **Step 5:** Commit `projeto Astro com Vitest`.

---

### Task 2: Conteúdo e schema

**Files:** Create `src/data/schema.ts`, `src/data/site.ts`, `src/lib/contato.ts`; Test `tests/schema.test.ts`, `tests/contato.test.ts`.

**Interfaces — Produces:**
- `src/data/schema.ts`:
  - `type TipoTela = 'exemplo' | 'projeto-proprio' | 'cliente'`
  - `type Tela = { id: string; tipo: TipoTela; legenda: string; imagem?: string; desenho?: 'chatbot' | 'planilha'; link?: { texto: string; url: string } }` — exatamente um entre `imagem` (nome do arquivo em `src/assets/telas/`) e `desenho`.
  - `type Servico = { id: string; nome: string; icone: string; resumo: string; vantagens: [string, string, string]; previa: string }` (`previa` = `id` de uma `Tela`).
  - `type Site = { marca: { nome: string; subtitulo: string }; chamada: { linha: string; titulo: [string, string]; frase: string }; telas: Tela[]; servicos: Servico[]; sobre: { titulo: string; paragrafos: string[] }; passos: { titulo: string; texto: string }[]; numeros: { valor: string; rotulo: string }[]; contato: { whatsapp: string; telefoneExibicao: string; email: string; regiao: string; cidades: string[]; mensagemWhatsapp: string }; seo: { titulo: string; descricao: string; url: string } }`
  - `function validarSite(dados: z.input<typeof schemaSite>): Site` — `z.strictObject` em todo nível; erro com o caminho do campo, como no site-prestador (`src/data/schema.ts` de lá serve de modelo).
  - Regras: ids de tela e de serviço únicos; tela com `imagem` XOR `desenho`; `link.url` é URL `https://`; `servico.previa` existe em `telas`; `vantagens` com exatamente 3; `whatsapp` normalizado como no site-prestador (`(11) 92599-5330` → `5511925995330`).
- `src/data/site.ts`: `export const site: Site = validarSite({...})` com os textos exatos da spec 7.2/7.3. Telas, nesta ordem: `volt-certo` (tipo `exemplo`, imagem `volt-certo.png`, link `{texto:'Ver o exemplo', url:'https://site-prestador.gl-automacao.workers.dev'}`), `painel-financeiro` (tipo `projeto-proprio`, imagem `painel-financeiro.png`, link `{texto:'Ver ao vivo', url:'https://painel-financeiro-m2fm.vercel.app/'}`), `chatbot` (`exemplo`, desenho `chatbot`), `planilha` (`exemplo`, desenho `planilha`). Legendas sem o prefixo (ex.: `'site para eletricista, com o pedido de orçamento chegando organizado no WhatsApp'`). Serviços: `sites`→`volt-certo`, `chatbot`→`chatbot`, `planilhas`→`planilha`, `apps`→`painel-financeiro`. `seo.titulo`: `'GL Automação | Sites, chatbots e automação para pequenos negócios em Osasco'`; `seo.url`: `'https://glautomacao.com.br'`; `contato.cidades`: Osasco, Barueri, Carapicuíba, Cotia; `contato.mensagemWhatsapp`: `'Olá! Vim pelo site da GL Automação.'`.
- `src/lib/contato.ts`:
  - `function linkWhatsApp(numero: string, texto: string): string` → `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
  - `function legendaCompleta(t: Tela): string` → `exemplo`: `"Exemplo: " + legenda`; `projeto-proprio`: `"Projeto próprio: " + legenda`; `cliente`: `legenda` com a primeira letra maiúscula.

- [ ] **Step 1: Testes que falham.** `schema.test.ts`: aceita `site` real; normaliza `'(11) 92599-5330'`; rejeita (com `/telas/`) tela com `imagem` e `desenho` juntos, tela sem nenhum dos dois, `link.url` `'http://x'`, ids repetidos, chave desconhecida `imagen`; rejeita (com `/servicos/`) `previa: 'nao-existe'` e `vantagens` com 2 itens. `contato.test.ts`: `legendaCompleta` dos três tipos; `linkWhatsApp('5511925995330', 'Olá! Vim pelo site da GL Automação.')` decodifica de volta ao texto e começa com `https://wa.me/5511925995330?text=`.
- [ ] **Step 2:** Rodar → FAIL (módulos não existem). **Step 3:** Implementar. **Step 4:** Rodar → PASS. **Step 5:** Commit `conteúdo e schema do site`.

---

### Task 3: Imagens (foto, logo, prints e prévia do link)

**Files:** Create `scripts/gerar-imagens.mjs`, `src/assets/marca/logo.png`, `src/assets/marca/foto.jpg`, `src/assets/telas/volt-certo.png`, `src/assets/telas/painel-financeiro.png`, `public/og.png`; Test `tests/imagens.test.ts`.

- `scripts/gerar-imagens.mjs` (roda com `node scripts/gerar-imagens.mjs`, usa o `sharp` instalado com o Astro e o Edge headless em `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe`):
  - **logo.png:** recorte de `originais/logo-gl.jpg` só da marca "GL" com o círculo (parte de cima, sem o texto), quadrado, 256×256.
  - **foto.jpg:** recorte quadrado no rosto de `originais/foto-gabriel.jpg` (o rosto ocupa a metade de cima), 320×320.
  - **volt-certo.png / painel-financeiro.png:** captura 1280×800 da página no ar (as URLs dos links da Task 2). Do Volt Certo, só o topo (chamada, serviços, fotos); o aviso de demonstração fica no rodapé e não aparece. Se a captura do Painel pedir login ou vier vazia, parar e avisar.
  - **og.png:** 1200×630, fundo `#050B1A` com brilho azul, `logo.png` à esquerda e "Sites, chatbots e automação para pequenos negócios · Osasco e região" à direita.
- [ ] **Step 1: Teste que falha** `tests/imagens.test.ts` (sharp `metadata()`): os 5 arquivos existem; `logo.png` 256×256; `foto.jpg` 320×320; telas 1280×800; `og.png` 1200×630; toda `Tela.imagem` do `site` existe em `src/assets/telas/`.
- [ ] **Step 2:** Rodar → FAIL. **Step 3:** Escrever o script e rodá-lo. **Step 4:** Olhar as 5 imagens (o rosto e a marca precisam estar inteiros e centralizados; ajustar o recorte se não). **Step 5:** Rodar → PASS. **Step 6:** Commit `imagens do site`.

---

### Task 4: Carrossel

**Files:** Create `src/scripts/carrossel.ts`; Test `tests/carrossel.test.ts` (`// @vitest-environment happy-dom`).

**Interfaces — Produces:**
- Marcação esperada (os componentes da Task 5 geram assim): raiz `[data-carrossel]` com `aria-roledescription="carrossel"`; trilho `[data-trilho]` (rolagem horizontal com `scroll-snap`); cada tela `[data-tela]` com `aria-roledescription="tela"` e `aria-label="N de T"`; bolinhas em `[data-pontos]`; legenda opcional `[data-legenda]` (texto vem de `data-legenda` da tela); botões opcionais `[data-anterior]` e `[data-proximo]`.
- `function criarCarrossel(raiz: HTMLElement, opcoes: { intervaloMs: number | null; porVez: () => number; movimentoReduzido: () => boolean }): { ir(n: number): void; atual(): number; parar(): void }`
  - páginas = `max(1, telas - porVez() + 1)`; `ir` dá a volta nas pontas; atualiza `aria-current="true"` na bolinha certa, a legenda e `scrollTo` do trilho.
  - giro automático só se `intervaloMs` não for `null` e `movimentoReduzido()` for falso; pausa em `mouseenter`, `focusin`, `pointerdown`; volta em `mouseleave`/`focusout`.
  - teclado: `ArrowRight`/`ArrowLeft` na raiz avançam/voltam.
  - rolagem manual (arrastar) atualiza `atual()` para a tela mais próxima.
- `function iniciarCarrosseis(doc: Document): void` — chama `criarCarrossel` em cada `[data-carrossel]` lendo `data-intervalo` (ms) e `data-por-vez` (`"1"` ou `"3"`; com `"3"`, vira 1 abaixo de 760 px), e `matchMedia('(prefers-reduced-motion: reduce)')`.

- [ ] **Step 1: Testes que falham** (montar no `document` uma raiz com 4 telas e os elementos acima; `vi.useFakeTimers()`):
  - `cria uma bolinha por página` (porVez 1 → 4; porVez 3 → 2).
  - `próximo dá a volta no fim` (`ir(4)` → `atual() === 0`) e `anterior dá a volta no começo`.
  - `bolinha atual tem aria-current` e `legenda mostra a da tela atual`.
  - `gira sozinho a cada 4000 ms` (avançar timers 4000 → `atual() === 1`).
  - `sem giro com reduzir movimento` (`movimentoReduzido: () => true`, avançar 12000 → `atual() === 0`).
  - `foco pausa o giro` (disparar `focusin`, avançar 8000 → continua 0; `focusout` + 4000 → 1).
  - `setas do teclado navegam` (`keydown` ArrowRight → 1; ArrowLeft → 0).
- [ ] **Step 2:** Rodar → FAIL. **Step 3:** Implementar. **Step 4:** Rodar → PASS. **Step 5:** Commit `carrossel`.

---

### Task 5: Página

**Files:** Create `src/layouts/Base.astro`, `src/lib/seo.ts`, `src/components/{Topo,Chamada,Notebook,Servicos,Sobre,Passos,Numeros,Contato,DesenhoChatbot,DesenhoPlanilha}.astro`; Modify `src/pages/index.astro`; Test `tests/seo.test.ts`, `tests/pagina.test.ts`.

**Interfaces:**
- Consumes: `site`, `Tela`, `Servico` (Task 2); `linkWhatsApp`, `legendaCompleta` (Task 2); `iniciarCarrosseis` (Task 4); imagens (Task 3).
- `src/lib/seo.ts`: `function dadosEstruturados(s: Site): Record<string, unknown>` → `{ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: s.marca.nome, url: s.seo.url, telephone: '+' + s.contato.whatsapp, email: s.contato.email, image: s.seo.url + '/og.png', areaServed: cidades como {'@type':'City', name}, founder: {'@type':'Person', name:'Gabriel'} }` — **sem** `address`.
- `Base.astro` props `{ site: Site }`: `lang="pt-BR"`, título e descrição da `seo`, `og:title`, `og:description`, `og:image` (`/og.png` absoluto), `og:url`, `twitter:card=summary_large_image`, `theme-color #050B1A`, favicon a partir do logo, JSON-LD, fontes importadas do @fontsource, tokens de cor da Global Constraints.
- Seções, na ordem e com os textos da spec 7.2: Topo (logo + "GL Automação"/"TECNOLOGIA", menu com âncoras `#servicos`, `#trabalhos`, `#sobre`, botão WhatsApp) · Chamada (`id="inicio"`) · Notebook (`id="trabalhos"`; carrossel `data-intervalo="4000" data-por-vez="1"` com as 4 telas: imagem via `<Image>` ou o desenho; legenda = `legendaCompleta`; link da tela abaixo da legenda) · Servicos (`id="servicos"`; carrossel `data-intervalo="" data-por-vez="3"`, sem giro, com setas; prévia = miniatura da tela indicada) · Sobre (`id="sobre"`; foto redonda + textos) · Passos (lista ordenada `<ol>`) · Numeros · Contato (telefone, e-mail `mailto:`, "Osasco e região", botão).
- `DesenhoChatbot` e `DesenhoPlanilha`: os desenhos do rascunho (`t-chat` e `t-plan` em `estilo-gl-final.html`).

- [ ] **Step 1: Testes que falham.**
  - `seo.test.ts`: `@type` `ProfessionalService`; `telephone === '+5511925995330'`; `areaServed` com 4 cidades; **não tem** `address`.
  - `pagina.test.ts` (lê `dist/index.html`): contém `site.chamada.titulo` (as 2 partes) e todos os `servicos[].nome`; contém `https://wa.me/5511925995330?text=`; contém `application/ld+json`; contém `property="og:image"`; **não** contém `noindex`; `não publica endereço` (não contém `streetAddress`, `postalCode`, `Bussocaba`, `CEP`); contém `Exemplo: site para eletricista` e `Projeto próprio:`; `links externos abrem em nova aba` (todo `<a href="https://` que não seja `wa.me` tem `target="_blank"` e `rel="noopener"`); não contém `localhost`; não contém `500+` nem `98%`.
- [ ] **Step 2:** `npm.cmd test` → FAIL. **Step 3:** Implementar `seo.ts`, `Base.astro`, componentes, `index.astro` (com `<script>` que chama `iniciarCarrosseis(document)`). **Step 4:** `npm.cmd test` → PASS.
- [ ] **Step 5:** Conferir no navegador (Edge headless, iframe de 375 px e janela de 1200 px) contra `estilo-gl-final.html`: sem rolagem para os lados; carrossel gira e a legenda troca; foto e logo nítidos.
- [ ] **Step 6:** Commit `página da GL Automação`.

---

### Task 6: README, publicação e domínio

**Files:** Create `README.md`.

- [ ] **Step 1:** README em português: o que é; rodar (`npm.cmd install`, `npm.cmd run dev`, `npm.cmd test`); editar `src/data/site.ts` (o que é cada parte; os 3 tipos de tela); trocar foto/logo/prints (`node scripts/gerar-imagens.mjs`); publicar; **apontar o domínio** (passos abaixo); **Perfil da Empresa no Google** (criar como empresa que atende na região do cliente, endereço oculto, área Osasco/Barueri/Carapicuíba/Cotia, mesmo nome, telefone e site); lembrete de tirar o alfinete de endereço do WhatsApp Business. Commit `README`.
- [ ] **Step 2 (autor):** criar no GitHub o repositório **público e vazio** `gl-automacao`. Claude: `git remote add origin https://github.com/gadperei/gl-automacao.git` e `git push -u origin main` (ancoragem USB se precisar).
- [ ] **Step 3 (autor, Cloudflare):** Workers & Pages → Create → importar o repositório `gl-automacao`; build `npm run build`; saída `dist`; `NODE_VERSION=22`. Mandar o endereço `*.workers.dev` gerado.
- [ ] **Step 4:** Conferir o site no ar (status 200, links, carrossel) e rodar Lighthouse local (Edge, mobile): Desempenho ≥ 90, SEO ≥ 90 (agora sem `noindex`).
- [ ] **Step 5 (autor, quando o registro.br aprovar `glautomacao.com.br`):** Cloudflare → Add a domain → `glautomacao.com.br` (plano Free) → copiar os 2 servidores DNS → registro.br → domínio → "Alterar servidores DNS" → colar → esperar ativar (pode levar horas). Depois: Worker `gl-automacao` → Settings → Domains & Routes → Add → Custom domain → `glautomacao.com.br` (e `www.glautomacao.com.br`).
- [ ] **Step 6:** Conferir `https://glautomacao.com.br` no ar com HTTPS. Testar a prévia mandando o link no WhatsApp (aparece a `og.png`). Tag `v1.0.0`, push.
