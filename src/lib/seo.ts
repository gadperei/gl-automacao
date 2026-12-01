import type { Site } from '../data/schema';

/** JSON-LD (schema.org) para o Google. Sem endereço: a GL atende na região do cliente. */
export function dadosEstruturados(s: Site): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: s.marca.nome,
    url: s.seo.url,
    telephone: '+' + s.contato.whatsapp,
    email: s.contato.email,
    image: s.seo.url + '/og.png',
    areaServed: s.contato.cidades.map((name) => ({ '@type': 'City', name })),
    founder: { '@type': 'Person', name: 'Gabriel' },
  };
}
