import type { Tela } from '../data/schema';

export function linkWhatsApp(numero: string, texto: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

const PREFIXO = { exemplo: 'Exemplo: ', 'projeto-proprio': 'Projeto próprio: ' } as const;

/** Legenda da tela com o tipo na frente ("Exemplo: …"), para não passar exemplo por cliente. */
export function legendaCompleta(t: Pick<Tela, 'tipo' | 'legenda'>): string {
  if (t.tipo === 'cliente') return t.legenda.charAt(0).toUpperCase() + t.legenda.slice(1);
  return PREFIXO[t.tipo] + t.legenda;
}
