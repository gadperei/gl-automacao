type Opcoes = {
  /** Tempo entre trocas automáticas, em ms. null = não gira sozinho. */
  intervaloMs: number | null;
  /** Quantas telas aparecem lado a lado. */
  porVez: () => number;
  movimentoReduzido: () => boolean;
};

/**
 * Liga um carrossel já montado no HTML:
 * [data-carrossel] > [data-trilho] > [data-tela]..., com [data-pontos], e opcionais
 * p[data-legenda] (texto vem do data-legenda da tela), [data-anterior], [data-proximo], [data-pausar].
 * Segue o padrão de carrossel do WAI-ARIA: região com nome, telas como grupos, giro pausável,
 * legenda anunciada só quando a própria pessoa troca de tela.
 */
export function criarCarrossel(raiz: HTMLElement, opcoes: Opcoes) {
  const trilho = raiz.querySelector<HTMLElement>('[data-trilho]')!;
  const telas = [...trilho.querySelectorAll<HTMLElement>('[data-tela]')];
  const pontos = raiz.querySelector<HTMLElement>('[data-pontos]');
  const legenda = raiz.querySelector<HTMLElement>('p[data-legenda]');
  const botaoPausar = raiz.querySelector<HTMLButtonElement>('[data-pausar]');
  const rotuloTela = raiz.dataset.rotuloTela ?? 'tela';

  let i = 0;
  let timer: ReturnType<typeof setInterval> | undefined;
  let comMouse = false;
  let comFoco = false;
  let pausadoPelaPessoa = false;

  const paginas = () => Math.max(1, telas.length - opcoes.porVez() + 1);

  raiz.setAttribute('role', 'region');
  raiz.setAttribute('aria-roledescription', 'carrossel');
  telas.forEach((t, k) => {
    t.setAttribute('role', 'group');
    t.setAttribute('aria-roledescription', rotuloTela);
    t.setAttribute('aria-label', `${k + 1} de ${telas.length}`);
  });
  legenda?.setAttribute('aria-live', 'off');

  // As bolinhas são criadas uma vez (e de novo só se o número de páginas mudar),
  // para o foco do teclado não se perder ao clicar numa delas.
  function criarPontos() {
    if (!pontos) return;
    pontos.replaceChildren(
      ...Array.from({ length: paginas() }, (_, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Ir para ${rotuloTela} ${k + 1}`);
        b.addEventListener('click', () => ir(k, true));
        return b;
      }),
    );
  }

  function desenhar() {
    if (pontos && pontos.children.length !== paginas()) criarPontos();
    pontos?.querySelectorAll('button').forEach((b, k) => {
      if (k === i) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    if (legenda) legenda.textContent = telas[i]?.dataset.legenda ?? '';
  }

  function ir(n: number, pelaPessoa = false) {
    const total = paginas();
    i = ((n % total) + total) % total;
    legenda?.setAttribute('aria-live', pelaPessoa ? 'polite' : 'off');
    const alvo = telas[i];
    trilho.scrollTo?.({
      left: alvo ? alvo.offsetLeft - trilho.offsetLeft : 0,
      behavior: opcoes.movimentoReduzido() ? 'auto' : 'smooth',
    });
    desenhar();
  }

  function parar() {
    if (timer) clearInterval(timer);
    timer = undefined;
  }
  function talvezGirar() {
    parar();
    const pode = opcoes.intervaloMs !== null && !opcoes.movimentoReduzido();
    if (!pode || comMouse || comFoco || pausadoPelaPessoa) return;
    timer = setInterval(() => ir(i + 1), opcoes.intervaloMs!);
  }

  raiz.querySelector('[data-anterior]')?.addEventListener('click', () => ir(i - 1, true));
  raiz.querySelector('[data-proximo]')?.addEventListener('click', () => ir(i + 1, true));
  botaoPausar?.addEventListener('click', () => {
    pausadoPelaPessoa = !pausadoPelaPessoa;
    botaoPausar.setAttribute('aria-pressed', String(pausadoPelaPessoa));
    botaoPausar.textContent = pausadoPelaPessoa ? 'Continuar' : 'Pausar';
    talvezGirar();
  });
  raiz.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault(); // senão o navegador também rola o trilho e pula uma tela
    ir(e.key === 'ArrowRight' ? i + 1 : i - 1, true);
  });
  raiz.addEventListener('mouseenter', () => {
    comMouse = true;
    talvezGirar();
  });
  raiz.addEventListener('mouseleave', () => {
    comMouse = false;
    talvezGirar();
  });
  raiz.addEventListener('focusin', () => {
    comFoco = true;
    talvezGirar();
  });
  raiz.addEventListener('focusout', (e) => {
    comFoco = raiz.contains(e.relatedTarget as Node | null);
    talvezGirar();
  });
  raiz.addEventListener('pointerdown', () => {
    pausadoPelaPessoa = true;
    botaoPausar?.setAttribute('aria-pressed', 'true');
    if (botaoPausar) botaoPausar.textContent = 'Continuar';
    talvezGirar();
  });

  // Quem arrasta com o dedo: a bolinha acompanha a tela mais próxima.
  let espera: ReturnType<typeof setTimeout> | undefined;
  trilho.addEventListener('scroll', () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      const pos = trilho.scrollLeft;
      let perto = 0;
      telas.forEach((t, k) => {
        const d = Math.abs(t.offsetLeft - trilho.offsetLeft - pos);
        if (d < Math.abs(telas[perto].offsetLeft - trilho.offsetLeft - pos)) perto = k;
      });
      if (perto !== i && perto < paginas()) {
        i = perto;
        desenhar();
      }
    }, 120);
  });

  desenhar();
  talvezGirar();
  return { ir, atual: () => i, parar };
}

/** Liga todos os carrosséis da página, lendo data-intervalo e data-por-vez. */
export function iniciarCarrosseis(doc: Document): void {
  const reduzido = doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
  doc.querySelectorAll<HTMLElement>('[data-carrossel]').forEach((raiz) => {
    const intervalo = Number(raiz.dataset.intervalo);
    const porVez = Number(raiz.dataset.porVez) || 1;
    criarCarrossel(raiz, {
      intervaloMs: intervalo > 0 ? intervalo : null,
      porVez: () => (porVez > 1 && (doc.defaultView?.innerWidth ?? 1000) < 760 ? 1 : porVez),
      movimentoReduzido: () => Boolean(reduzido?.matches),
    });
  });
}
