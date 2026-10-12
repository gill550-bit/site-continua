export const WHATSAPP_NUMERO = '[WHATSAPP_NUMERO]';
export const EMAIL_CONTATO = '[EMAIL_CONTATO]';
export const MOSTRAR_PRECOS = false;

export const content = {
  brand: 'CONTÍNUA',
  slogan: 'Hoje funciona. Amanhã também.',
  region: 'Belo Horizonte e região · MG',
  regionLabel: 'ONDE ATENDEMOS',
  service: 'Manutenção predial por assinatura',
  home: {
    headingLines: ['Manutenção predial', 'por assinatura para', 'condomínios e', 'empresas em BH'],
    title: 'Manutenção predial por assinatura para condomínios e empresas em BH',
    description: 'Manutenção predial por assinatura mensal em Belo Horizonte e região. Peça o check-up do seu imóvel à CONTÍNUA.',
    primary: 'Pedir o check-up do meu imóvel',
    secondary: 'Falar no WhatsApp',
    micro: 'Você vê o diagnóstico antes de decidir.',
    audienceLabel: 'PARA O SEU IMÓVEL',
    audienceTitle: 'Cada imóvel tem uma rotina.\nO cuidado precisa acompanhar.',
    photoAlt: 'Imagem ilustrativa de edifícios residenciais com jardins em Belo Horizonte',
    photoLabel: 'Cuidado contínuo. Do prédio à rotina.',
    photoRegion: 'BELO HORIZONTE E REGIÃO',
    condoText: 'Para síndicos e administradoras de condomínios.',
    businessText: 'Para pequenas e médias empresas.',
    explore: 'Conhecer',
  },
  ui: { checkup: 'Pedir check-up', menuOpen: 'Abrir menu', menuClose: 'Fechar menu', nav: 'Navegação principal', footerNav: 'Links do rodapé', home: 'Início', back: 'Voltar ao início', contactTitle: 'Falar com a CONTÍNUA', contactPending: 'O contato será disponibilizado em breve.', close: 'Fechar', contactNumber: 'WhatsApp', contactEmail: 'E-mail', footerLinks: 'EXPLORE', copyright: 'CONTÍNUA · Hoje funciona. Amanhã também.', whatsapp: 'Falar no WhatsApp' },
  nav: [
    { label: 'Condomínios', to: '/condominios' }, { label: 'Empresas', to: '/empresas' },
    { label: 'Como funciona', to: '/como-funciona' }, { label: 'Planos', to: '/planos' }, { label: 'Quem somos', to: '/quem-somos' },
  ] as const,
  pages: {
    '/condominios': { title: 'Condomínios', description: 'Manutenção predial por assinatura para síndicos e administradoras de condomínios em Belo Horizonte e região.', text: '[Conteúdo sobre manutenção para condomínios em breve.]' },
    '/empresas': { title: 'Empresas', description: 'Manutenção predial por assinatura para pequenas e médias empresas em Belo Horizonte e região.', text: '[Conteúdo sobre manutenção para empresas em breve.]' },
    '/como-funciona': { title: 'Como funciona', description: 'Conheça a manutenção predial por assinatura mensal da CONTÍNUA.', text: '[Etapas do atendimento e da assinatura em breve.]' },
    '/check-up': { title: 'Check-up do imóvel', description: 'Peça o check-up do seu imóvel em Belo Horizonte e região. Você vê o diagnóstico antes de decidir.', text: '[Informações e solicitação do check-up em breve.]' },
    '/planos': { title: 'Planos', description: 'Conheça os planos de manutenção predial por assinatura da CONTÍNUA.', text: '[Informações sobre os planos em breve.]' },
    '/compromissos': { title: 'Compromissos', description: 'Conheça os compromissos da CONTÍNUA com o cuidado contínuo do seu imóvel.', text: '[Nossos compromissos em breve.]' },
    '/quem-somos': { title: 'Quem somos', description: 'Conheça a CONTÍNUA, empresa de manutenção predial por assinatura em Belo Horizonte e região.', text: '[A história e a equipe da CONTÍNUA em breve.]' },
    '/perguntas-frequentes': { title: 'Perguntas frequentes', description: 'Dúvidas sobre manutenção predial por assinatura e o check-up da CONTÍNUA.', text: '[Perguntas e respostas em breve.]' },
    '/contato': { title: 'Contato', description: 'Fale com a CONTÍNUA sobre manutenção predial em Belo Horizonte e região.', text: '[Informações de contato em breve.]' },
    '/privacidade': { title: 'Privacidade', description: 'Informações sobre privacidade e tratamento de dados no site da CONTÍNUA.', text: '[Política de privacidade em breve.]' },
  },
  footerLinks: [
    { label: 'Como funciona', to: '/como-funciona' }, { label: 'Planos', to: '/planos' }, { label: 'Compromissos', to: '/compromissos' }, { label: 'Quem somos', to: '/quem-somos' }, { label: 'Perguntas frequentes', to: '/perguntas-frequentes' }, { label: 'Contato', to: '/contato' }, { label: 'Privacidade', to: '/privacidade' },
  ] as const,
};
export type PagePath = keyof typeof content.pages;
export function getWhatsappUrl(number = WHATSAPP_NUMERO): string | null {
  if (number.includes('[')) return null;
  const digits = number.replace(/\D/g, '');
  return /^\d{10,15}$/.test(digits) ? `https://wa.me/${digits}` : null;
}
export function pageHead(path: PagePath | '/') {
  const page = path === '/' ? content.home : content.pages[path];
  const title = path === '/' ? `${content.brand} — ${content.service} em BH` : `${page.title} — ${content.brand}`;
  return { meta: [{ title }, { name: 'description', content: page.description }, { property: 'og:title', content: title }, { property: 'og:description', content: page.description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: path }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: path }] };
}
