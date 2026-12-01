# Site da GL Automação

Página única da GL Automação: sites, chatbot de WhatsApp, planilhas automáticas e apps para pequenos negócios de Osasco e região. Feito em Astro, publicado no Cloudflare.

## Rodar no computador

No PowerShell use `npm.cmd` / `npx.cmd` (a política do Windows bloqueia `npm.ps1`).

```powershell
npm.cmd install      # só na primeira vez
npm.cmd run dev      # abre em http://localhost:4321
npm.cmd test         # gera o site e roda todos os testes
```

> Rode os testes a partir de `C:\...` com **C maiúsculo** (limitação do Vitest no Windows).

## Editar o conteúdo

Todo o texto fica em **`src/data/site.ts`**:

- **chamada:** frase de cima, título (2 partes: a segunda sai em degradê) e frase de apoio.
- **telas:** as telas do notebook. Cada uma tem um **tipo**, que aparece na frente da legenda:
  - `exemplo` → "Exemplo: …" (empresa fictícia ou demonstração, como o Volt Certo)
  - `projeto-proprio` → "Projeto próprio: …" (algo que você fez para você, como o Painel Financeiro)
  - `cliente` → só a legenda (trabalho real de cliente; use só com autorização dele)
  
  E **uma** destas duas: `imagem` (arquivo em `src/assets/telas/`) **ou** `desenho` (`chatbot` ou `planilha`). Opcional: `link` (`texto` e `url` com `https://`).
- **servicos:** nome, ícone, resumo, **3** vantagens e `previa` (o `id` da tela que aparece no cartão).
- **sobre, passos, numeros, contato, seo:** o resto da página. Nunca coloque endereço nem números que você não consegue provar.

Se algo estiver errado, o build para e diz qual campo, por exemplo `telas[0].link.url: o link precisa começar com https://`. Os números entre colchetes contam a partir de zero: `telas[0]` é a **primeira** tela.

## Trocar foto, logo e prints

Os arquivos originais ficam em `originais/` (`foto-gabriel.jpg`, `logo-gl.jpg`). Para regenerar tudo:

```powershell
node scripts/gerar-imagens.mjs
```

Ele recorta a foto e o logo (os recortes ficam no topo do script, em `RECORTE_FOTO` e `RECORTE_LOGO`), tira prints dos sites no ar com o Edge e monta a imagem de prévia do link (`public/og.png`). Para um print novo, adicione a página em `PRINTS` e a tela em `site.ts`.

## Publicar

Enquanto o domínio não estiver ligado, `seo.url` em `src/data/site.ts` fica com o endereço `workers.dev` do site, para a prévia do link no WhatsApp funcionar.

Cada `git push` na `main` publica sozinho no Cloudflare. Se o cabo da internet bloquear o GitHub, ligue a **ancoragem USB** do celular.

Primeira vez: Cloudflare → **Workers & Pages → Create** → importar o repositório `gl-automacao` → build `npm run build`, saída `dist`, variável `NODE_VERSION` = `22`.

## Ligar o domínio glautomacao.com.br

1. Registre `glautomacao.com.br` no [registro.br](https://registro.br) (com seu CPF).
2. Cloudflare → **Add a domain** → `glautomacao.com.br` → plano **Free**. Ele mostra **2 servidores DNS**.
3. registro.br → seu domínio → **Alterar servidores DNS** → cole os 2 servidores do Cloudflare. A ativação pode levar algumas horas.
4. Cloudflare → Worker `gl-automacao` → **Settings → Domains & Routes → Add → Custom domain** → `glautomacao.com.br`. Repita com `www.glautomacao.com.br`.
5. Em `src/data/site.ts`, troque `seo.url` do endereço `workers.dev` para `https://glautomacao.com.br`, rode `npm.cmd test` e faça o push.
6. Abra `https://glautomacao.com.br` e mande o link para você mesmo no WhatsApp para ver a prévia.

## Aparecer no Google Maps (recomendado)

1. Entre em [business.google.com](https://business.google.com) com a conta `glautomacaotecnologia@gmail.com`.
2. Crie o perfil **GL Automação**, categoria parecida com "Serviço de desenvolvimento de sites" ou "Consultor de informática".
3. Quando perguntar se os clientes vão até você, responda **não**: escolha **"atendo na região do cliente"** e informe Osasco, Barueri, Carapicuíba e Cotia. Assim o **endereço fica oculto**.
4. Use exatamente o mesmo nome, telefone `(11) 92599-5330` e site `https://glautomacao.com.br`.
5. Faça a verificação que o Google pedir.

## Cuidados

- No perfil do **WhatsApp Business**, tire o alfinete de endereço e deixe só "Osasco e região".
- O Volt Certo é uma empresa **fictícia**: nunca mude o tipo dele para `cliente`.
