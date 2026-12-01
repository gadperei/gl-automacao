// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { criarCarrossel } from '../src/scripts/carrossel';

let raiz: HTMLElement;

function montar(telas = 4) {
  document.body.innerHTML = `
    <div data-carrossel tabindex="0">
      <div data-trilho>
        ${Array.from({ length: telas }, (_, i) => `<div data-tela data-legenda="Legenda ${i}">Tela ${i}</div>`).join('')}
      </div>
      <button data-anterior>‹</button><button data-proximo>›</button>
      <div data-pontos></div>
      <p data-legenda></p>
    </div>`;
  raiz = document.querySelector('[data-carrossel]')!;
}

const criar = (opcoes: Partial<Parameters<typeof criarCarrossel>[1]> = {}) =>
  criarCarrossel(raiz, { intervaloMs: 4000, porVez: () => 1, movimentoReduzido: () => false, ...opcoes });
const pontos = () => raiz.querySelectorAll('[data-pontos] button');
const tecla = (key: string) => raiz.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

beforeEach(() => {
  vi.useFakeTimers();
  montar();
});
afterEach(() => vi.useRealTimers());

describe('criarCarrossel', () => {
  test('cria uma bolinha por página', () => {
    criar();
    expect(pontos()).toHaveLength(4);
    montar();
    criar({ porVez: () => 3 });
    expect(pontos()).toHaveLength(2);
  });

  test('próximo dá a volta no fim', () => {
    const c = criar();
    c.ir(4);
    expect(c.atual()).toBe(0);
  });

  test('anterior dá a volta no começo', () => {
    const c = criar();
    raiz.querySelector<HTMLButtonElement>('[data-anterior]')!.click();
    expect(c.atual()).toBe(3);
  });

  test('bolinha atual tem aria-current e a legenda é a da tela atual', () => {
    const c = criar();
    c.ir(2);
    expect(pontos()[2].getAttribute('aria-current')).toBe('true');
    expect(pontos()[0].hasAttribute('aria-current')).toBe(false);
    expect(raiz.querySelector('p[data-legenda]')!.textContent).toBe('Legenda 2');
  });

  test('telas ganham rótulo "N de T"', () => {
    criar();
    expect(raiz.querySelectorAll('[data-tela]')[1].getAttribute('aria-label')).toBe('2 de 4');
  });

  test('gira sozinho a cada 4000 ms', () => {
    const c = criar();
    vi.advanceTimersByTime(4000);
    expect(c.atual()).toBe(1);
  });

  test('sem giro com reduzir movimento', () => {
    const c = criar({ movimentoReduzido: () => true });
    vi.advanceTimersByTime(12000);
    expect(c.atual()).toBe(0);
  });

  test('sem giro quando o intervalo é nulo', () => {
    const c = criar({ intervaloMs: null });
    vi.advanceTimersByTime(12000);
    expect(c.atual()).toBe(0);
  });

  test('foco pausa o giro', () => {
    const c = criar();
    raiz.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    vi.advanceTimersByTime(8000);
    expect(c.atual()).toBe(0);
    raiz.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    vi.advanceTimersByTime(4000);
    expect(c.atual()).toBe(1);
  });

  test('mouse em cima pausa o giro', () => {
    const c = criar();
    raiz.dispatchEvent(new MouseEvent('mouseenter'));
    vi.advanceTimersByTime(8000);
    expect(c.atual()).toBe(0);
  });

  test('setas do teclado navegam', () => {
    const c = criar();
    tecla('ArrowRight');
    expect(c.atual()).toBe(1);
    tecla('ArrowLeft');
    expect(c.atual()).toBe(0);
  });

  test('clicar numa bolinha vai para a página dela', () => {
    const c = criar();
    (pontos()[3] as HTMLButtonElement).click();
    expect(c.atual()).toBe(3);
  });
});
