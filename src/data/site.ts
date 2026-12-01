// Todo o conteúdo do site da GL Automação fica AQUI.
// Tipos de tela: 'exemplo' (empresa fictícia ou demonstração), 'projeto-proprio' (feito para você mesmo),
// 'cliente' (trabalho real para um cliente). O tipo aparece na frente da legenda.
import { validarSite } from './schema';

export const site = validarSite({
  marca: { nome: 'GL Automação', subtitulo: 'TECNOLOGIA' },

  chamada: {
    linha: 'Tecnologia para pequenos negócios de Osasco e região',
    titulo: ['Seu negócio', 'no automático'],
    frase: 'Sites que trazem cliente, chatbot que responde no WhatsApp, planilhas que fazem as contas e apps do seu jeito.',
  },

  telas: [
    {
      id: 'volt-certo',
      tipo: 'exemplo',
      legenda: 'site para eletricista, com o pedido de orçamento chegando organizado no WhatsApp',
      imagem: 'volt-certo.png',
      link: { texto: 'Ver o exemplo', url: 'https://site-prestador.gl-automacao.workers.dev' },
    },
    {
      id: 'painel-financeiro',
      tipo: 'projeto-proprio',
      legenda: 'app de finanças com entradas, gastos e saldo do mês',
      imagem: 'painel-financeiro.png',
      link: { texto: 'Ver ao vivo', url: 'https://painel-financeiro-m2fm.vercel.app/' },
    },
    {
      id: 'chatbot',
      tipo: 'exemplo',
      legenda: 'chatbot de WhatsApp que responde, mostra o cardápio e anota o pedido',
      desenho: 'chatbot',
    },
    {
      id: 'planilha',
      tipo: 'exemplo',
      legenda: 'planilha que atualiza sozinha o status de cada serviço e o total a receber',
      desenho: 'planilha',
    },
  ],

  servicos: [
    {
      id: 'sites',
      nome: 'Sites',
      icone: '🌐',
      resumo: 'Seu negócio aparece no Google e o cliente pede orçamento pelo WhatsApp.',
      vantagens: ['Aparece no Google e no Maps', 'Orçamento chega pronto no WhatsApp', 'No ar em até 7 dias'],
      previa: 'volt-certo',
    },
    {
      id: 'chatbot',
      nome: 'Chatbot de WhatsApp',
      icone: '💬',
      resumo: 'Responde dúvidas e anota pedidos enquanto você trabalha.',
      vantagens: ['Responde as perguntas de sempre', 'Anota pedidos e agendamentos', 'Passa para você quando precisa'],
      previa: 'chatbot',
    },
    {
      id: 'planilhas',
      nome: 'Planilhas automáticas',
      icone: '📊',
      resumo: 'Contas, controle de serviços e cobranças sem copiar e colar.',
      vantagens: ['Contas que se fazem sozinhas', 'Controle de serviços e cobranças', 'Relatório do mês pronto'],
      previa: 'planilha',
    },
    {
      id: 'apps',
      nome: 'Apps sob medida',
      icone: '📱',
      resumo: 'Um aplicativo simples, do jeito que o seu negócio funciona.',
      vantagens: ['Funciona no celular', 'Do jeito do seu negócio', 'Seus dados guardados com segurança'],
      previa: 'painel-financeiro',
    },
  ],

  sobre: {
    titulo: 'Oi, eu sou o Gabriel',
    paragrafos: [
      'Técnico em mecatrônica, morador de Osasco, com anos de experiência em manutenção e obras. Hoje eu uso tecnologia para tirar do seu dia o trabalho repetido: responder sempre as mesmas perguntas, copiar dados de uma planilha para outra, perder pedido no WhatsApp.',
      'Você fala direto comigo, do orçamento à entrega.',
    ],
  },

  passos: [
    { titulo: 'Conversa', texto: 'Você me conta como o seu negócio funciona hoje, pelo WhatsApp.' },
    { titulo: 'Proposta', texto: 'Eu digo o que dá para automatizar, o prazo e o preço.' },
    { titulo: 'Entrega', texto: 'Você vê funcionando e só paga o restante depois de aprovar.' },
    { titulo: 'Ajustes', texto: 'Eu acompanho e ajusto o que for preciso no dia a dia.' },
  ],

  numeros: [
    { valor: '7 dias', rotulo: 'para entregar um site' },
    { valor: 'Osasco', rotulo: 'e região' },
  ],

  contato: {
    whatsapp: '(11) 92599-5330',
    telefoneExibicao: '(11) 92599-5330',
    email: 'glautomacaotecnologia@gmail.com',
    regiao: 'Osasco e região',
    cidades: ['Osasco', 'Barueri', 'Carapicuíba', 'Cotia'],
    mensagemWhatsapp: 'Olá! Vim pelo site da GL Automação.',
  },

  seo: {
    titulo: 'GL Automação | Sites, chatbots e automação para pequenos negócios em Osasco',
    descricao:
      'Sites, chatbot de WhatsApp, planilhas automáticas e apps para pequenos negócios de Osasco e região. Fale direto com o Gabriel pelo WhatsApp.',
    // Enquanto o domínio não funciona, use o endereço workers.dev. Depois troque para https://glautomacao.com.br
    url: 'https://gl-automacao.gl-automacao.workers.dev',
  },
});
