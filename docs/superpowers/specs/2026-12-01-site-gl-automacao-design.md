# Site da GL Automação

Data: 2026-12-01 · Status: aprovado pelo autor em 2026-12-01

## 1. Intenção e porquê

O autor (Gabriel, técnico em mecatrônica de Osasco, programa com IA, ~20h/semana) está começando a prospectar clientes por telefone: primeiro eletricistas da região (lista e roteiro prontos), depois outros pequenos negócios. Hoje a **GL Automação** só existe como perfil de WhatsApp Business. Quem recebe a ligação ou a mensagem e procura a GL não acha nada, e isso derruba a confiança justamente de quem diz que "faz sites".

O site da GL é a **vitrine da própria GL**: mostra que ela existe, o que faz, quem faz, exemplos reais, e leva a pessoa a **chamar no WhatsApp**. Posicionamento escolhido pelo autor: **amplo** ("automação e tecnologia para pequenos negócios"), com 4 serviços: sites, chatbot de WhatsApp, automação de planilhas e apps.

## 2. Objetivos

- Página única no ar em **glautomacao.com.br** (o autor vai registrar), abrindo rápido no celular.
- Visual escolhido pelo autor (seção 7), com **carrossel de trabalhos dentro de um notebook** no topo.
- Um clique leva ao WhatsApp do negócio com mensagem pronta.
- Encontrável no Google por "GL Automação". Buscas genéricas ("site para pequeno negócio Osasco") são meta de longo prazo, que depende do Perfil da Empresa no Google (seção 8).
- Conteúdo fácil de trocar (textos, telas do carrossel, foto) sem mexer na estrutura.

## 3. Não objetivos (v1)

- Blog, várias páginas, área de cliente, formulário com banco de dados, pagamento online.
- Exemplos novos de chatbot e de planilha (serão projetos à parte; ver 7.4).
- E-mail no domínio próprio (pode vir depois; o contato continua `glautomacaotecnologia@gmail.com`).
- Ferramentas de estatística de visitas.

## 4. Anti-objetivos

- **Número inventado.** Nada de "500+ projetos" ou "98% de satisfação". Só números verdadeiros.
- **Prometer como pronto o que ainda não tem exemplo.** Chatbot e planilha aparecem como serviços, mas as telas do carrossel são marcadas como exemplo ilustrativo enquanto não houver trabalho real.
- **Endereço residencial público.** Só "Osasco e região"; nada de rua, número ou alfinete no mapa.
- Parecer template genérico de agência, ou ser lento no celular.

## 5. Restrições

- **Autor iniciante:** gera o código com IA; código e conteúdo precisam ser simples de editar, com README em português.
- **Ambiente:** Windows + PowerShell (`npm.cmd`/`npx.cmd`); Vitest só a partir de `C:/` maiúsculo; o cabo de internet às vezes bloqueia github.com (usar ancoragem USB).
- **Hospedagem:** Cloudflare (mesmo fluxo do site-prestador: repositório no GitHub ligado ao Cloudflare, cada push na `main` publica). Vercel Hobby não serve (proíbe uso comercial).
- **Domínio:** `glautomacao.com.br` estava livre em 2026-12-01 (consulta ao registro.br). O registro é feito pelo autor, com o CPF dele. O site deve funcionar antes disso num endereço `*.workers.dev`.
- **Exposição pessoal:** o autor decidiu aparecer com **nome e foto**. A política de atividades externas da Amazon (empregador) ainda não foi conferida; essa decisão é dele e está registrada aqui.
- Custo: só o domínio (~R$ 40/ano).

## 6. Abordagens consideradas

| Abordagem | Prós | Contras |
|---|---|---|
| **Projeto novo em Astro (ESCOLHIDA)** | Mesmo caminho do site-prestador, que o autor já domina; HTML puro, rápido e bom para o Google; hospedagem grátis no Cloudflare | Mais um repositório para cuidar |
| Reaproveitar o molde do site-prestador | Parece mais rápido | O molde é feito para prestador (perguntas técnicas, antes/depois, avaliações); as seções da GL são outras, viraria remendo |
| Construtor pronto (Wix, Hostinger) | Editável sem código | Mensalidade; enfraquece o argumento de quem vende site |

## 7. O que o autor decidiu

Referência visual trazida pelo autor: página escura azul-marinho, brilho azul, título grande centralizado, notebook mostrando um site, cartões de vidro, faixa de números. Rascunho aprovado: `.superpowers/brainstorm/256-1796135721/content/estilo-gl-final.html` (é a fonte de verdade do visual; abrir no navegador).

### 7.1 Visual

- Fundo azul-marinho quase preto `#050B1A` com brilho radial azul no topo e embaixo.
- Cores do logo: azul `#2F7BFF`, ciano `#3FD0FF`, violeta `#7A5CFF`; texto `#EAF1FF`; texto secundário `#8FA3C7`.
- Cartões de "vidro": fundo branco translúcido (~5–8%), borda azul translúcida, cantos arredondados.
- Botões principais em degradê azul → violeta.
- Tipografia: **Sora** nos títulos, **Manrope** no texto (Google Fonts).
- Segunda linha do título principal em degradê ciano → azul → violeta (como na referência).

### 7.2 Seções (de cima para baixo)

1. **Topo:** marca GL Automação (logo do autor, ver 7.5) + menu (Início, Serviços, Trabalhos, Sobre, cada um rolando até sua seção) + botão "Falar no WhatsApp".
2. **Chamada:** linha "Tecnologia para pequenos negócios de Osasco e região"; título "Seu negócio / no automático"; frase "Sites que trazem cliente, chatbot que responde no WhatsApp, planilhas que fazem as contas e apps do seu jeito."; botões "Pedir orçamento no WhatsApp" e "Ver trabalhos" (rola até o carrossel do notebook / seção Trabalhos).
3. **Notebook em carrossel** (ver 7.3).
4. **O que eu faço:** carrossel de cartões de vidro, um por serviço (3 visíveis no computador, 1 por vez no celular, com setas e bolinhas), cada um com uma prévia e 3 vantagens:
   - **Sites:** aparece no Google e no Maps · orçamento chega pronto no WhatsApp · no ar em até 7 dias
   - **Chatbot de WhatsApp:** responde as perguntas de sempre · anota pedidos e agendamentos · passa para você quando precisa
   - **Planilhas automáticas:** contas que se fazem sozinhas · controle de serviços e cobranças · relatório do mês pronto
   - **Apps sob medida:** funciona no celular · do jeito do seu negócio · seus dados guardados com segurança
5. **Quem faz:** foto do autor + "Oi, eu sou o Gabriel" + texto (rascunho aprovado): "Técnico em mecatrônica, morador de Osasco, com anos de experiência em manutenção e obras. Hoje eu uso tecnologia para tirar do seu dia o trabalho repetido: responder sempre as mesmas perguntas, copiar dados de uma planilha para outra, perder pedido no WhatsApp. Você fala direto comigo, do orçamento à entrega."
6. **Como funciona** (sequência real, numerada): 1 Conversa — "Você me conta como o seu negócio funciona hoje, pelo WhatsApp." · 2 Proposta — "Eu digo o que dá para automatizar, o prazo e o preço." · 3 Entrega — "Você vê funcionando e só paga o restante depois de aprovar." · 4 Ajustes — "Eu acompanho e ajusto o que for preciso no dia a dia."
7. **Números verdadeiros:** "7 dias — para entregar um site" e "Osasco — e região". (O autor pediu para tirar "4 serviços".)
8. **Contato:** "Vamos conversar?" + (11) 92599-5330 + glautomacaotecnologia@gmail.com + "Osasco e região" + botão "Chamar no WhatsApp".

### 7.3 Carrossel do notebook

- Gira sozinho (~4 s), para quando o mouse está em cima ou o dedo toca; arrasta no celular; bolinhas clicáveis; legenda embaixo de cada tela; respeita "reduzir movimento" do sistema (sem giro automático).
- Telas, nesta ordem, cada uma com legenda e, quando houver, link "ver ao vivo":
  1. **Site do eletricista (Volt Certo)** — legenda: "Exemplo: site para eletricista, com o pedido de orçamento chegando organizado no WhatsApp" — link "ver o exemplo" para https://site-prestador.gl-automacao.workers.dev. O Volt Certo é uma **empresa fictícia de demonstração** (o próprio site diz isso no rodapé), então é apresentado como exemplo, nunca como cliente.
  2. **App de finanças (Painel Financeiro)** — legenda: "Projeto próprio: app de finanças com entradas, gastos e saldo do mês" — link "ver ao vivo" para https://painel-financeiro-m2fm.vercel.app/ (versão pública com dados fictícios). É um app pessoal do autor, mostrado como projeto próprio, não como trabalho para cliente.
- Cada tela tem, no arquivo de conteúdo, o tipo (`exemplo`, `projeto próprio` ou, no futuro, `cliente`), que define o começo da legenda. Hoje nenhuma é `cliente`.
  3. **Chatbot de WhatsApp** — exemplo ilustrativo (ver 7.4)
  4. **Planilha automática** — exemplo ilustrativo (ver 7.4)

### 7.4 Telas sem trabalho real ainda

Chatbot e planilha **não têm trabalho real** para mostrar. Decisão (minha, para o autor conferir): entram no carrossel como ilustração desenhada no próprio site (conversa de WhatsApp de uma lanchonete fictícia; planilha de serviços com status de pagamento), com a legenda começando por **"Exemplo:"**, e sem link "ver ao vivo". Quando houver um trabalho real, a tela é trocada.

### 7.5 Contato e marca

- WhatsApp: `wa.me/5511925995330` com mensagem pronta "Olá! Vim pelo site da GL Automação."
- E-mail: `glautomacaotecnologia@gmail.com` (link `mailto:`).
- Logo: fornecido pelo autor em `originais/logo-gl.jpg` (JPG ~382x512 com fundo azul-marinho: marca "GL" em neon + "GL AUTOMAÇÃO / TECNOLOGIA").
- Foto do autor: fornecida em `originais/foto-gabriel.jpg` (~237x512, fundo cinza claro, camisa preta); usar recortada em círculo no rosto.

## 8. Decisões minhas (Claude), para o autor conferir

- **Telas do carrossel 1 e 2 como prints reais** (capturas dos sites no ar, otimizadas), não desenhos. Do Volt Certo, só a parte de cima (chamada, serviços, fotos); o aviso de demonstração fica no rodapé dele e não entra no print, mas a legenda já diz "Exemplo".
- **Painel Financeiro continua na Vercel:** é um app pessoal, sem fins comerciais, apenas linkado como portfólio. Se um dia virar produto vendido, muda para o Cloudflare.
- **Google Maps da própria GL (fora do código, recomendado):** criar um Perfil da Empresa no Google como "empresa que atende na região do cliente", **com o endereço oculto**, área Osasco, Barueri, Carapicuíba e Cotia, e o mesmo nome, telefone e site do site e do WhatsApp. O README traz o passo a passo. Sem isso, o site aparece na busca por "GL Automação", mas dificilmente em buscas genéricas como "site para pequeno negócio Osasco"; essas ficam como meta de longo prazo, não como critério de pronto.
- **Google:** página indexável (o oposto do Volt Certo); título "GL Automação | Sites, chatbots e automação para pequenos negócios em Osasco"; descrição com os 4 serviços e "Osasco e região"; dados estruturados de negócio local (`ProfessionalService`) com nome, telefone, e-mail, área atendida (Osasco, Barueri, Carapicuíba, Cotia) e **sem endereço**; imagem de prévia (`og:image`) para o link ficar bonito no WhatsApp.
- **Sem endereço nem mapa** em lugar nenhum.
- **Repositório público** `gadperei/gl-automacao` no GitHub, publicado no Cloudflare; primeiro em `*.workers.dev`, depois em `glautomacao.com.br` (DNS no Cloudflare).
- **Conteúdo num arquivo só** (`src/data/site.ts` ou similar): textos, serviços, telas do carrossel, contatos. O formato fica com o construtor.
- **Sugestão fora do código:** tirar o alfinete de endereço do perfil do WhatsApp Business e deixar só "Osasco e região".

## 9. Deixado para o construtor

- Organização dos arquivos, componentes e formato do arquivo de conteúdo.
- Implementação do carrossel (de preferência rolagem nativa com `scroll-snap` e pouco JS), com teclado e leitor de tela funcionando.
- Otimização das imagens (formatos modernos, tamanhos por tela) e meta de desempenho: Lighthouse mobile ≥ 90.
- Testes: pelo menos o link do WhatsApp (formato e codificação), o conteúdo validado no build, e uma checagem da página gerada (título, dados estruturados sem endereço, todos os serviços, links "ver ao vivo").
- README em português: rodar, editar o conteúdo, trocar foto/logo/telas, publicar, apontar o domínio.
