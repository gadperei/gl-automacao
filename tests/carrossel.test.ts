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
      <button data-anterior>‹</button><button data-proximo>›</button><button data-pausar aria-pressed="false">Pausar</button>
      <div data-pontos></div>
      <p data-legenda aria-live="polite"></p>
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

  test('foco continua na bolinha depois de clicar', () => {
    criar();
    const b = pontos()[2] as HTMLButtonElement;
    b.focus();
    b.click();
    expect(document.activeElement).toBe(pontos()[2]);
  });

  test('seta do teclado não deixa o navegador rolar junto', () => {
    criar();
    const e = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    raiz.dispatchEvent(e);
    expect(e.defaultPrevented).toBe(true);
  });

  test('legenda não é anunciada durante o giro automático, só depois de ação da pessoa', () => {
    const c = criar();
    const leg = raiz.querySelector('p[data-legenda]')!;
    expect(leg.getAttribute('aria-live')).toBe('off');
    vi.advanceTimersByTime(4000);
    expect(leg.getAttribute('aria-live')).toBe('off');
    raiz.querySelector<HTMLButtonElement>('[data-proximo]')!.click();
    expect(leg.getAttribute('aria-live')).toBe('polite');
    expect(c.atual()).toBe(2);
  });

  test('botão pausar para o giro', () => {
    const c = criar();
    const p = raiz.querySelector<HTMLButtonElement>('[data-pausar]')!;
    p.click();
    expect(p.getAttribute('aria-pressed')).toBe('true');
    vi.advanceTimersByTime(12000);
    expect(c.atual()).toBe(0);
    p.click();
    vi.advanceTimersByTime(4000);
    expect(c.atual()).toBe(1);
  });

  test('tirar o mouse não retoma o giro se o foco ainda está no carrossel', () => {
    const c = criar();
    raiz.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    raiz.dispatchEvent(new MouseEvent('mouseenter'));
    raiz.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(8000);
    expect(c.atual()).toBe(0);
  });

  test('carrossel é uma região e cada tela um grupo', () => {
    criar();
    expect(raiz.getAttribute('role')).toBe('region');
    expect(raiz.querySelector('[data-tela]')!.getAttribute('role')).toBe('group');
  });
});
