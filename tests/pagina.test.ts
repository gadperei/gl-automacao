import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { site } from '../src/data/site';

// Lê o HTML gerado pelo `astro build` (o `npm test` roda o build antes).
const html = readFileSync('dist/index.html', 'utf8');
const css = readdirSync('dist/_astro').filter((f) => f.endsWith('.css')).map((f) => readFileSync('dist/_astro/' + f, 'utf8')).join('\n');

describe('página gerada', () => {
  test('tem o título da chamada e todos os serviços', () => {
    for (const parte of site.chamada.titulo) expect(html).toContain(parte);
    for (const s of site.servicos) expect(html).toContain(s.nome);
  });
  test('botões apontam para o WhatsApp', () => {
    expect(html).toContain(`https://wa.me/${site.contato.whatsapp}?text=`);
  });
  test('tem dados estruturados e prévia do link', () => {
    expect(html).toContain('application/ld+json');
    expect(html).toContain('property="og:image"');
  });
  test('aparece no Google', () => {
    expect(html).not.toContain('noindex');
  });
  test('não publica endereço', () => {
    for (const proibido of ['streetAddress', 'postalCode', 'Bussocaba', 'CEP']) expect(html).not.toContain(proibido);
  });
  test('legendas dizem o tipo de cada tela', () => {
    expect(html).toContain('Exemplo: site para eletricista');
    expect(html).toContain('Projeto próprio:');
  });
  test('links externos abrem em nova aba', () => {
    const externos = [...html.matchAll(/<a\b[^>]*href="https:\/\/(?!wa\.me)[^"]*"[^>]*>/g)].map((m) => m[0]);
    for (const a of externos) {
      expect(a, a).toContain('target="_blank"');
      expect(a, a).toContain('rel="noopener"');
    }
  });
  test('os apps aparecem só em print, sem link para abrir', () => {
    for (const proibido of ['painel-financeiro-m2fm', 'vercel.app', 'site-prestador', 'workers.dev']) expect(html).not.toContain(proibido);
  });
  test('carrossel só rola para o lado (no celular, arrastar para cima não esvazia a tela do notebook)', () => {
    const regra = css.match(/\.trilho\{[^}]*\}/)?.[0] ?? '';
    // O build pode juntar as duas regras em "overflow:auto hidden" (x, y).
    expect(regra).toMatch(/overflow:auto hidden|overflow-x:auto.*overflow-y:hidden|overflow-y:hidden.*overflow-x:auto/);
  });
  test('desenho do chatbot mostra as últimas mensagens quando a tela é pequena (como no WhatsApp)', () => {
    const regra = css.match(/\.msgs\[[^\]]*\]\{[^}]*\}/)?.[0] ?? '';
    expect(regra).toContain('justify-content:flex-end');
    expect(regra).toContain('overflow:hidden');
  });
  test('sem números inventados nem endereço local', () => {
    for (const proibido of ['500+', '98%', 'localhost']) expect(html).not.toContain(proibido);
  });
  test('menu tem Início, Serviços, Trabalhos e Sobre', () => {
    const nav = html.match(/<nav[\s\S]*?<\/nav>/)![0];
    for (const a of ['#inicio', '#servicos', '#trabalhos', '#sobre']) expect(nav).toContain(`href="${a}"`);
  });
  test('logo e foto nítidos em tela de celular (versão 2x)', () => {
    const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    const foto = imgs.find((i) => i.includes('Foto do Gabriel'))!;
    expect(foto).toMatch(/srcset="[^"]* 2x/);
    expect(imgs.some((i) => i.includes('/_astro/logo') && / 2x/.test(i))).toBe(true);
  });
  test('prévia do link aponta para o endereço do site', () => {
    expect(html).toContain(`property="og:image" content="${site.seo.url}/og.png"`);
  });
});
