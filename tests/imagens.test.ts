import { existsSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, test } from 'vitest';
import { site } from '../src/data/site';

const tamanho = async (arquivo: string) => {
  const m = await sharp(arquivo).metadata();
  return [m.width, m.height];
};

describe('imagens do site', () => {
  test('logo 256×256', async () => {
    expect(await tamanho('src/assets/marca/logo.png')).toEqual([256, 256]);
  });
  test('foto 320×320', async () => {
    expect(await tamanho('src/assets/marca/foto.jpg')).toEqual([320, 320]);
  });
  test('telas 1280×800', async () => {
    expect(await tamanho('src/assets/telas/volt-certo.png')).toEqual([1280, 800]);
    expect(await tamanho('src/assets/telas/painel-financeiro.png')).toEqual([1280, 800]);
  });
  test('prévia do link 1200×630', async () => {
    expect(await tamanho('public/og.png')).toEqual([1200, 630]);
  });
  test('toda tela com imagem tem o arquivo', () => {
    for (const t of site.telas) if (t.imagem) expect(existsSync(`src/assets/telas/${t.imagem}`), t.imagem).toBe(true);
  });
});
