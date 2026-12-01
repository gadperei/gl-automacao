import { describe, expect, test } from 'vitest';
import { legendaCompleta, linkWhatsApp } from '../src/lib/contato';

const tela = (tipo: any) => ({ id: 'x', tipo, legenda: 'site para eletricista', desenho: 'chatbot' as const });

describe('legendaCompleta', () => {
  test('exemplo', () => {
    expect(legendaCompleta(tela('exemplo'))).toBe('Exemplo: site para eletricista');
  });
  test('projeto próprio', () => {
    expect(legendaCompleta(tela('projeto-proprio'))).toBe('Projeto próprio: site para eletricista');
  });
  test('cliente começa com maiúscula', () => {
    expect(legendaCompleta(tela('cliente'))).toBe('Site para eletricista');
  });
});

describe('linkWhatsApp', () => {
  test('monta o link com a mensagem codificada', () => {
    const texto = 'Olá! Vim pelo site da GL Automação.';
    const link = linkWhatsApp('5511925995330', texto);
    expect(link.startsWith('https://wa.me/5511925995330?text=')).toBe(true);
    expect(new URL(link).searchParams.get('text')).toBe(texto);
  });
});
