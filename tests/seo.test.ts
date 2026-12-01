import { describe, expect, test } from 'vitest';
import { site } from '../src/data/site';
import { dadosEstruturados } from '../src/lib/seo';

describe('dadosEstruturados', () => {
  const d = dadosEstruturados(site) as any;
  test('negócio de serviço com telefone e e-mail', () => {
    expect(d['@type']).toBe('ProfessionalService');
    expect(d.name).toBe('GL Automação');
    expect(d.telephone).toBe('+5511925995330');
    expect(d.email).toBe('glautomacaotecnologia@gmail.com');
    expect(d.image).toBe('https://glautomacao.com.br/og.png');
  });
  test('atende 4 cidades', () => {
    expect(d.areaServed).toHaveLength(4);
    expect(d.areaServed[0]).toEqual({ '@type': 'City', name: 'Osasco' });
  });
  test('não tem endereço', () => {
    expect(d).not.toHaveProperty('address');
  });
});
