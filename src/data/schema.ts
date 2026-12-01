import { z } from 'zod';

z.config(z.locales.pt()); // mensagens de erro do Zod em português

/** Deixa só os dígitos e garante o código do Brasil (55) na frente. */
export function normalizarWhatsapp(entrada: string): string {
  let digitos = entrada.replace(/\D/g, '');
  if (digitos.length === 10 || digitos.length === 11) digitos = '55' + digitos;
  if (!/^55\d{10,11}$/.test(digitos)) throw new Error(`WhatsApp inválido: "${entrada}"`);
  return digitos;
}

const texto = z.string().trim().min(1, 'não pode ficar vazio');

const whatsapp = z.string().transform((valor, ctx) => {
  try {
    return normalizarWhatsapp(valor);
  } catch (e) {
    ctx.addIssue({ code: 'custom', message: (e as Error).message });
    return z.NEVER;
  }
});

const tela = z
  .strictObject({
    id: texto,
    tipo: z.enum(['exemplo', 'projeto-proprio', 'cliente']),
    legenda: texto,
    imagem: texto.optional(),
    desenho: z.enum(['chatbot', 'planilha']).optional(),
    link: z
      .strictObject({
        texto: texto,
        url: z.string().regex(/^https:\/\/\S+$/, 'o link precisa começar com https://'),
      })
      .optional(),
  })
  .superRefine((t, ctx) => {
    if (!t.imagem === !t.desenho) {
      ctx.addIssue({ code: 'custom', message: 'cada tela precisa de "imagem" OU "desenho" (um dos dois, nunca os dois)' });
    }
  });

const servico = z.strictObject({
  id: texto,
  nome: texto,
  icone: texto,
  resumo: texto,
  vantagens: z.tuple([texto, texto, texto]),
  previa: texto,
});

const idsUnicos = (nome: string) => (lista: { id: string }[], ctx: z.RefinementCtx) => {
  const vistos = new Set<string>();
  lista.forEach((x, i) => {
    if (vistos.has(x.id)) ctx.addIssue({ code: 'custom', path: [i, 'id'], message: `id de ${nome} repetido: "${x.id}"` });
    vistos.add(x.id);
  });
};

const schemaSite = z
  .strictObject({
    marca: z.strictObject({ nome: texto, subtitulo: texto }),
    chamada: z.strictObject({ linha: texto, titulo: z.tuple([texto, texto]), frase: texto }),
    telas: z.array(tela).min(1).superRefine(idsUnicos('tela')),
    servicos: z.array(servico).min(1).superRefine(idsUnicos('serviço')),
    sobre: z.strictObject({ titulo: texto, paragrafos: z.array(texto).min(1) }),
    passos: z.array(z.strictObject({ titulo: texto, texto: texto })).min(1),
    numeros: z.array(z.strictObject({ valor: texto, rotulo: texto })),
    contato: z.strictObject({
      whatsapp,
      telefoneExibicao: texto,
      email: z.email(),
      regiao: texto,
      cidades: z.array(texto).min(1),
      mensagemWhatsapp: texto,
    }),
    seo: z.strictObject({ titulo: texto, descricao: texto, url: z.url().transform((u) => u.replace(/\/+$/, '')) }),
  })
  .superRefine((s, ctx) => {
    const telas = new Set(s.telas.map((t) => t.id));
    s.servicos.forEach((sv, i) => {
      if (!telas.has(sv.previa)) {
        ctx.addIssue({ code: 'custom', path: ['servicos', i, 'previa'], message: `prévia "${sv.previa}" não é o id de nenhuma tela` });
      }
    });
  });

export type Site = z.output<typeof schemaSite>;
export type Tela = Site['telas'][number];
export type TipoTela = Tela['tipo'];
export type Servico = Site['servicos'][number];
export type DadosSite = z.input<typeof schemaSite>;

/** Confere o arquivo de conteúdo e explica o erro com o caminho do campo. */
export function validarSite(dados: DadosSite): Site {
  const r = schemaSite.safeParse(dados);
  if (r.success) return r.data;
  const linhas = r.error.issues.map((i) => `- ${caminho(i.path)}: ${i.message}`);
  throw new Error(`Erro no arquivo de conteúdo (src/data/site.ts):\n${linhas.join('\n')}`);
}

function caminho(path: PropertyKey[]): string {
  return path.map((p, i) => (typeof p === 'number' ? `[${p}]` : (i === 0 ? '' : '.') + String(p))).join('');
}
