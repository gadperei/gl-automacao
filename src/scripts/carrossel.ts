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
 * p[data-legenda] (texto vem do data-legenda da tela), [data-anterior], [data-proximo].
 */
export function criarCarrossel(raiz: HTMLElement, opcoes: Opcoes) {
  const trilho = raiz.querySelector<HTMLElement>('[data-trilho]')!;
  const telas = [...trilho.querySelectorAll<HTMLElement>('[data-tela]')];
  const pontos = raiz.querySelector<HTMLElement>('[data-pontos]');
  const legenda = raiz.querySelector<HTMLElement>('p[data-legenda]');
  let i = 0;
  let timer: ReturnType<typeof setInterval> | undefined;
  let pausado = false;

  const paginas = () => Math.max(1, telas.length - opcoes.porVez() + 1);

  telas.forEach((t, k) => {
    t.setAttribute('aria-roledescription', 'tela');
    t.setAttribute('aria-label', `${k + 1} de ${telas.length}`);
  });

  function desenhar() {
    if (pontos) {
      pontos.replaceChildren(
        ...Array.from({ length: paginas() }, (_, k) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Ir para a tela ${k + 1}`);
          if (k === i) b.setAttribute('aria-current', 'true');
          b.addEventListener('click', () => ir(k));
          return b;
        }),
      );
    }
    if (legenda) legenda.textContent = telas[i]?.dataset.legenda ?? '';
  }

  function ir(n: number) {
    const total = paginas();
    i = ((n % total) + total) % total;
    const alvo = telas[i];
    trilho.scrollTo?.({
      left: alvo ? alvo.offsetLeft - trilho.offsetLeft : 0,
      behavior: opcoes.movimentoReduzido() ? 'auto' : 'smooth',
    });
    desenhar();
  }

  function iniciar() {
    parar();
    if (opcoes.intervaloMs === null || opcoes.movimentoReduzido() || pausado) return;
    timer = setInterval(() => ir(i + 1), opcoes.intervaloMs);
  }
  function parar() {
    if (timer) clearInterval(timer);
    timer = undefined;
  }
  const pausar = () => {
    pausado = true;
    parar();
  };
  const retomar = () => {
    pausado = false;
    iniciar();
  };

  raiz.querySelector('[data-anterior]')?.addEventListener('click', () => ir(i - 1));
  raiz.querySelector('[data-proximo]')?.addEventListener('click', () => ir(i + 1));
  raiz.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') ir(i + 1);
    if (e.key === 'ArrowLeft') ir(i - 1);
  });
  raiz.addEventListener('mouseenter', pausar);
  raiz.addEventListener('mouseleave', retomar);
  raiz.addEventListener('focusin', pausar);
  raiz.addEventListener('focusout', retomar);
  raiz.addEventListener('pointerdown', pausar);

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
  iniciar();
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
