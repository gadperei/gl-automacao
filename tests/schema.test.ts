import { describe, expect, test } from 'vitest';
import { validarSite } from '../src/data/schema';
import { site } from '../src/data/site';

const copia = () => structuredClone(site) as any;

describe('validarSite', () => {
  test('aceita o arquivo de conteúdo real', () => {
    expect(() => validarSite(copia())).not.toThrow();
  });

  test('normaliza o WhatsApp digitado com máscara', () => {
    const c = copia();
    c.contato.whatsapp = '(11) 92599-5330';
    expect(validarSite(c).contato.whatsapp).toBe('5511925995330');
  });

  test('rejeita tela com imagem e desenho juntos', () => {
    const c = copia();
    c.telas[0].desenho = 'chatbot';
    expect(() => validarSite(c)).toThrow(/telas/);
  });

  test('rejeita tela sem imagem e sem desenho', () => {
    const c = copia();
    delete c.telas[0].imagem;
    expect(() => validarSite(c)).toThrow(/telas/);
  });

  test('rejeita link sem https', () => {
    const c = copia();
    c.telas[0].link = { texto: 'Ver', url: 'http://x' };
    expect(() => validarSite(c)).toThrow(/telas/);
  });

  test('rejeita telas com id repetido', () => {
    const c = copia();
    c.telas[1].id = c.telas[0].id;
    expect(() => validarSite(c)).toThrow(/telas/);
  });

  test('rejeita campo com nome digitado errado', () => {
    const c = copia();
    c.telas[0].imagen = c.telas[0].imagem;
    expect(() => validarSite(c)).toThrow(/telas\[0\].*imagen/);
  });

  test('rejeita serviço com prévia que não existe', () => {
    const c = copia();
    c.servicos[0].previa = 'nao-existe';
    expect(() => validarSite(c)).toThrow(/servicos/);
  });

  test('rejeita serviço sem exatamente 3 vantagens', () => {
    const c = copia();
    c.servicos[0].vantagens = ['a', 'b'];
    expect(() => validarSite(c)).toThrow(/servicos/);
  });
  test('tira a barra do fim do endereço do site', () => {
    const c = copia();
    c.seo.url = 'https://exemplo.com.br/';
    expect(validarSite(c).seo.url).toBe('https://exemplo.com.br');
  });

  test('mensagens de erro em português', () => {
    const c = copia();
    c.telas[0].imagen = 'x';
    c.contato.email = 'nao-e-email';
    let msg = '';
    try { validarSite(c); } catch (e) { msg = (e as Error).message; }
    expect(msg).not.toMatch(/Unrecognized|Invalid/);
  });
});
