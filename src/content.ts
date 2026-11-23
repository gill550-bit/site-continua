import type { FileRouteTypes } from "@/routeTree.gen";
// ─────────────────────────────────────────────────────────────────────────────
// CONTÍNUA — única fonte de textos, contatos, links e chaves de configuração.
// Edite aqui; os componentes não precisam ser tocados.
// Regras do briefing: ver "O que NÃO prometer" (nada de prazo de solução, preço
// definitivo, garantia, laudo, ART/RRT, atendimento 24 h, "mais barato"…).
// ─────────────────────────────────────────────────────────────────────────────

// ── Configuração ─────────────────────────────────────────────────────────────
export const WHATSAPP_NUMERO = "5531983307272"; // (31) 98330-7272
export const EMAIL_CONTATO = "[EMAIL_CONTATO]";
export const INSTAGRAM_USUARIO = "continua.manutencao"; // usuário sem @; liga o botão "Fale conosco" e o rodapé
// Redes sociais do rodapé (ícones com link, nova aba). Só estas duas.
/** Acesso à área do cliente (painel externo). */
export const AREA_CLIENTE = {
  label: "Área do cliente",
  url: "https://painel.continuacorp.com.br/",
};

export const REDES_SOCIAIS = [
  {
    key: "instagram",
    label: "Instagram da CONTÍNUA",
    url: "https://www.instagram.com/continua.manutencao/",
  },
  {
    key: "linkedin",
    label: "LinkedIn da CONTÍNUA",
    url: "https://www.linkedin.com/company/145312772",
  },
] as const;
export const DOMINIO = "https://continuacorp.com.br"; // ex.: https://www.continua.com.br (liga canonical/og:url)
export const CNPJ = ""; // só aparece no rodapé se preenchido
export const WEBHOOK_LEADS = "https://api.web3forms.com/submit"; // Formulário de contato → e-mail (Web3Forms). Vazio = formulário não envia
export const FORM_ACCESS_KEY = "68cff70f-3e53-46cf-b16d-3d007225e28e"; // Chave pública do Web3Forms (recebida por e-mail em web3forms.com). Vazio = formulário não envia
export const GA4_ID = "G-VJMZ77CCYK"; // GA4: só carrega depois do consentimento de cookies
export const META_PIXEL_ID = "";
export const METRICOOL_HASH = "c72ecb38672534242449d7dff5020a3c"; // Análise do site (Metricool). Só carrega após consentimento de cookies.
export const MOSTRAR_PRECOS = false; // true = "a partir de R$ …" nos planos
export const MOSTRAR_ANCORA_PRECO = false; // true = tabela "Quanto custa comprar separado"
export const MOSTRAR_VALORES = false; // valores da empresa: manter desligado por enquanto

export type IconKey =
  | "headset"
  | "siren"
  | "files"
  | "hourglass"
  | "door"
  | "wallet"
  | "shield"
  | "clock"
  | "zap"
  | "droplets"
  | "hammer"
  | "doorOpen"
  | "building"
  | "lifebuoy"
  | "cpu"
  | "search";

// ── Planos ───────────────────────────────────────────────────────────────────
export const plans = [
  { key: "start", name: "Start", franquia: "8 h", rollover: "até 1,6 h", mensal: 1350, anual: 16200 },
  {
    key: "essencial",
    name: "Essencial",
    franquia: "16 h",
    rollover: "até 3,2 h",
    mensal: 2450,
    anual: 29400,
  },
  {
    key: "operacao",
    name: "Operação",
    franquia: "32 h",
    rollover: "até 6,4 h",
    mensal: 4370,
    anual: 52440,
  },
  {
    key: "gestao",
    name: "Gestão",
    franquia: "Personalizada",
    rollover: null,
    mensal: null,
    anual: null,
  },
] as const;
export type Plan = (typeof plans)[number];

// Referência de mercado (só aparece com MOSTRAR_ANCORA_PRECO = true). Revisar fontes antes de ligar.
export const anchorRows = [
  { item: "Hora de eletricista ou encanador", faixa: "R$ 70 a R$ 130" },
  { item: "Visita técnica", faixa: "R$ 100 a R$ 250" },
  { item: "Adicional de urgência", faixa: "+50% a +100%" },
  { item: "Hora de engenheiro", faixa: "R$ 280 a R$ 350" },
  { item: "Soma mensal estimada*", faixa: "R$ 1.380 a R$ 3.100" },
] as const;

export const content = {
  brand: "CONTÍNUA",
  integrations: {
    login: "Acesso para integrações", email: "E-mail", password: "Senha", signIn: "Entrar", signUp: "Criar conta",
    google: "Continuar com Google", lovable: "Continue with Lovable", forgot: "Esqueci minha senha",
    sent: "Confira seu e-mail para continuar.", failure: "Não foi possível continuar. Tente novamente.",
    reset: "Definir nova senha", save: "Salvar senha", saved: "Senha atualizada.",
    connect: "Conectar", to: "à CONTÍNUA", client: "Aplicativo", approve: "Permitir conexão", deny: "Cancelar conexão",
    summary: "Esta conexão permite consultar e, se sua conta for administradora, editar os textos do site em seu nome.",
    boundary: "As permissões da sua conta continuam valendo.", profile: "Compartilhar seu perfil básico", shareEmail: "Compartilhar seu e-mail",
    extra: "Permissão adicional solicitada:", invalid: "Solicitação inválida ou expirada. Inicie a conexão novamente no seu agente.",
    retry: "Tentar novamente", signOut: "Trocar conta", account: "Conta conectada", destination: "Destino da conexão",
  },
  slogan: "Seu imóvel em dia. Todos os dias.",
  service: "Manutenção predial por assinatura",
  ctaTo: "/contato",

  // ── Home ───────────────────────────────────────────────────────────────────
  home: {
    slogan: "Seu imóvel em dia. Todos os dias.",
    headingLines: ["Manutenção predial", "por assinatura para", "condomínios e", "empresas"],
    title: "CONTÍNUA | Manutenção predial em Belo Horizonte",
    description:
      "Manutenção predial por assinatura em Belo Horizonte: check-up mensal feito por técnico, um canal único e relatório todo mês do seu imóvel.",
    subtitle:
      "Check-up mensal feito por técnico especializado, um canal único de contato e um relatório que mostra, todo mês, o que mudou no seu imóvel.",
    primary: "Fale conosco",
    secondary: "Ver como funciona ↓",
    micro: "Você vê o diagnóstico antes de decidir.",
    cidades: "Planos em Belo Horizonte e Grande BH. Obras, adequações e implantações em todo o estado de Minas Gerais.",
    diagnostico: {
      label: "Quero o diagnóstico do meu imóvel",
      message: "Olá! Vim pelo site da CONTÍNUA e quero o diagnóstico do meu imóvel.",
    },
    verComoFunciona: "Ver como funciona",
    audienceLabel: "PARA O SEU IMÓVEL",
    audienceTitle: "Cada imóvel tem uma rotina.\nO cuidado precisa acompanhar.",
    photoAlt: "Imagem ilustrativa de edifícios residenciais com jardins",
    photoLabel: "Cuidado contínuo. Do prédio à rotina.",
    condoText: "Para síndicos e administradoras de condomínios.",
    businessText: "Para empresas de todos os portes.",
    explore: "Conhecer",
    credibility: [
      "Check-up feito por técnico especializado",
      "Engenharia por trás de cada intervenção",
      "Relatório em até 5 dias",
    ],
    problem: {
      eyebrow: "O PROBLEMA",
      title: "Manutenção só quando quebra sai caro.",
      cards: [
        {
          icon: "siren",
          title: "Urgência tem preço de urgência",
          text: "Quando a manutenção só acontece depois da falha, o serviço é feito às pressas e custa mais.",
        },
        {
          icon: "files",
          title: "Um prestador para cada serviço",
          text: "Cada um faz do seu jeito, ninguém guarda o histórico e o gestor não sabe avaliar os orçamentos.",
        },
        {
          icon: "hourglass",
          title: "Custos que não aparecem",
          text: "Horas do gestor, operação parada, retrabalho e o problema que volta depois de “resolvido”.",
        },
        {
          icon: "door",
          title: "Gente entrando sem registro",
          text: "Prestadores variados circulam pelo imóvel sem identificação nem controle de acesso.",
        },
      ],
      ladderTitle: "Do sinal pequeno à emergência",
      ladder: [
        {
          label: "Hoje",
          text: "Um sinal pequeno: uma mancha, um disjuntor que desarma, uma torneira que pinga.",
        },
        {
          label: "Amanhã",
          text: "O problema cresce: infiltração, fiação aquecida, vazamento escondido.",
        },
        { label: "Depois", text: "A emergência: parada, serviço urgente e risco para as pessoas." },
      ],
    },
    compromissos: {
      eyebrow: "NOSSOS 3 COMPROMISSOS",
      title: "O que muda para você, na prática.",
      items: [
        {
          title: "Nenhum gasto sem aprovação",
          text: "Obras e adequações só começam com orçamento aprovado por você.",
        },
        {
          title: "Problema que volta é investigado até a causa",
          text: "Não tratamos só o sintoma: procuramos a origem para o problema não voltar.",
        },
        {
          title: "Prova mensal",
          text: "Todo mês você recebe os números do seu imóvel, no Painel de Impacto.",
        },
      ],
      link: "Ver todos os compromissos",
    },
    frentes: {
      eyebrow: "AS 3 FRENTES DE IMPACTO",
      title: "Dinheiro, risco e tempo sob controle.",
      items: [
        {
          key: "dinheiro",
          tab: "Dinheiro",
          title: "Gasto previsível, menos urgência cara",
          points: [
            "Mensalidade fixa, sem susto no fim do mês.",
            "Prevenção para evitar a emergência cara.",
            "Fim do orçamento que ninguém sabe avaliar.",
            "Imóvel com histórico documentado.",
          ],
        },
        {
          key: "risco",
          tab: "Risco e controle",
          title: "Menos surpresa, mais controle",
          points: [
            "Check-up mensal dos sistemas do imóvel.",
            "Quem entra no imóvel é identificado e registrado.",
            "Relatório com fotos e prioridades.",
            "Condições aparentes de segurança observadas em cada visita.",
          ],
        },
        {
          key: "tempo",
          tab: "Tempo e operação",
          title: "Gestor livre, imóvel funcionando",
          points: [
            "Um canal único para abrir chamados.",
            "Fim da caça a prestador e das cobranças.",
            "Menos paradas por falha evitável.",
          ],
        },
      ],
    },
    steps: {
      title: "Em 3 passos, com o diagnóstico antes da decisão.",
      items: [
        {
          title: "Check-up inicial",
          text: "Um técnico especializado visita o imóvel e avalia cada sistema com você.",
        },
        {
          title: "Relatório de Saúde do Imóvel",
          text: "Em até 5 dias, com fotos, prioridades e plano de ação.",
        },
        {
          title: "Você escolhe o plano",
          text: "Com o diagnóstico em mãos, no tamanho certo do seu imóvel.",
        },
      ],
    },
    painel: {
      eyebrow: "PAINEL DE IMPACTO",
      title: "Você não precisa acreditar. Você vê todo mês.",
      text: "Junto com o relatório mensal, o Painel mostra o que mudou no imóvel, e não só o que foi feito.",
      link: "Conhecer o check-up e o relatório",
    },
    planos: {
      eyebrow: "PLANOS",
      title: "O plano certo é indicado depois do check-up.",
      text: "No tamanho do seu imóvel, com o escopo que ele realmente precisa.",
      link: "Ver os planos",
    },
    unico: {
      title: "Menos fornecedores para coordenar. Mais certeza do que foi feito.",
      cards: [
        {
          icon: "headset",
          title: "Um canal único",
          text: "Em vez de vários prestadores, um só contato para elétrica, hidráulica, pintura, civil e gesso.",
        },
        {
          icon: "search",
          title: "Problema que volta é investigado",
          text: "Não tratamos só o sintoma: procuramos a origem para o problema não voltar.",
        },
        {
          icon: "wallet",
          title: "Nenhum gasto sem aprovação",
          text: "Obras e adequações só começam com orçamento aprovado por você.",
        },
      ],
      padraoBlock: {
        title: "Menos fornecedores para coordenar. Mais certeza do que foi feito.",
        items: [
          {
            title: "Um canal único",
            text: "Em vez de vários prestadores, um só contato para elétrica, hidráulica, pintura, civil e gesso.",
          },
          {
            title: "Problema que volta é investigado",
            text: "Não tratamos só o sintoma: procuramos a origem para o problema não voltar.",
          },
          {
            title: "Nenhum gasto sem aprovação",
            text: "Obras e adequações só começam com orçamento aprovado por você.",
          },
        ],
      },
    },
    /** Links internos da home (texto âncora descritivo). */
    linksInternos: {
      checkup: "Ver o que o check-up avalia",
      compromissos: "Nossos compromissos",
    },
    paraQuem: {
      title: "Para quem é",
      lead: "Veja onde você se encaixa.",
      itens: [
        {
          key: "condominio",
          title: "Condomínio",
          text: "Prestador que some, gasto sem previsibilidade e a memória do prédio que vai embora quando o síndico muda.",
          alt: "Técnico de camisa verde-escura anota em uma prancheta na casa de bombas de um condomínio, acompanhado pelo síndico.",
          botao: "Falar sobre o meu condomínio",
          link: { to: "/condominios", label: "Ver manutenção para condomínios" },
          message:
            "Olá! Vim pelo site da CONTÍNUA e quero saber mais informações dos planos de manutenção para o meu condomínio.",
        },
        {
          key: "administradora",
          title: "Administradora",
          text: "Muitos prédios e prestadores, sem padrão e sem prova do serviço para mostrar ao síndico.",
          alt: "Gerente de contratos analisa um relatório impresso com fotos de imóveis, em uma mesa de escritório com pastas organizadas.",
          botao: "Falar sobre os meus prédios",
          link: { to: "/condominios", label: "Ver manutenção para administradoras" },
          message:
            "Olá! Vim pelo site da CONTÍNUA e quero saber mais informações dos planos de manutenção para os prédios da minha administradora.",
        },
        {
          key: "empresa",
          title: "Empresa",
          text: "Manutenção só quando quebra e operação parada por uma falha que dava para evitar.",
          alt: "Dois técnicos de capacete branco vistoriam um quadro elétrico industrial ao lado de câmaras frigoríficas, acompanhados por um gerente com prancheta.",
          botao: "Falar sobre a minha empresa",
          link: { to: "/empresas", label: "Ver manutenção para empresas" },
          message:
            "Olá! Vim pelo site da CONTÍNUA e quero saber mais informações dos planos de manutenção para a minha empresa.",
        },
      ],
    },
    cuidamos: {
      title: "O que cuidamos",
      itens: [
        { key: "eletrica", label: "Elétrica", alt: "Técnico de manutenção verificando um quadro elétrico em um prédio" },
        { key: "hidraulica", label: "Hidráulica", alt: "Técnico de manutenção inspecionando tubulação e registro de água" },
        { key: "pintura", label: "Pintura", alt: "Técnico de manutenção pintando uma parede de prédio com rolo" },
        { key: "civil-alvenaria", label: "Civil e alvenaria", alt: "Técnico de manutenção reparando a alvenaria de uma parede em um prédio" },
        { key: "gesso-acabamentos", label: "Gesso e acabamentos", alt: "Técnico de manutenção instalando uma placa de gesso em uma parede de prédio" },
        { key: "demais-servicos", label: "Demais serviços de manutenção predial", alt: "Técnico de manutenção predial caminhando com maleta de ferramentas por uma casa de máquinas" },
      ],
    },
    solucoes: {
      title: "Quatro soluções, uma rotina",
      subtitle:
        "Você vê o diagnóstico antes de escolher. Depois, escolhe a solução que resolve o que o imóvel precisa.",
      cards: [
        {
          nome: "Start",
          texto:
            "O cuidado com seu imóvel começa aqui. Um só contato, atendimento por prioridade e cada serviço registrado com fotos.",
        },
        { nome: "Essencial", texto: "Para imóveis com mais sistemas e chamados frequentes." },
        {
          nome: "Operação",
          texto: "Para operações de maior porte, com atendimento ágil e prioridades bem definidas.",
        },
        {
          nome: "Gestão",
          texto: "Vários imóveis, uma gestão integrada, com escopo ajustado à sua rede.",
        },
      ],
      botao: "Ver as soluções",
      linha:
        "Como pedir proposta: 1) peça o check-up; 2) receba o relatório em até 5 dias; 3) escolha a solução. Nenhum gasto sem a sua aprovação.",
    },
    relatorio: {
      title: "Você não precisa acreditar. Você vê todo mês.",
      text: "Todo mês, um relatório mostra o que está regular, o que pede atenção e o que é prioridade.",
      aviso: "As telas são um exemplo, com dados fictícios.",
      botao: "Ver como funciona",
    },
    faqTitle: "Perguntas frequentes",
    faqLink: "Ver todas as perguntas",
  },

  // ── Painel de Impacto (exemplo ilustrativo, dados fictícios) ──────────────
  seal: "Exemplo ilustrativo – dados fictícios",
  painelExemplo: {
    titulo: "Painel de Impacto · mês de exemplo",
    comparacao: "vs. mês anterior",
    indicadores: [
      { label: "Chamados resolvidos", valor: "14", delta: "eram 11", status: "Melhorou" },
      {
        label: "Tempo médio de fechamento",
        valor: "3,2 dias",
        delta: "eram 3,6 dias",
        status: "Melhorou",
      },
      {
        label: "Itens de Prioritário para Regular",
        valor: "5",
        delta: "eram 2",
        status: "Melhorou",
      },
      { label: "Recorrências tratadas na causa", valor: "2", delta: "eram 2", status: "Estável" },
      { label: "Preventivas executadas", valor: "9", delta: "eram 9", status: "Estável" },
      { label: "Pendências com mais de 30 dias", valor: "1", delta: "eram 0", status: "Piorou" },
    ],
    legenda: "Status de cada ponto: Nova, Estável, Melhorou, Piorou, Resolvida.",
  },

  // ── Páginas (título/descrição/metadados) ──────────────────────────────────
  pages: {
    "/login": { title: "Acesso para integrações | CONTÍNUA", description: "Entre na sua conta para autorizar uma integração de agentes com a CONTÍNUA.", text: "" },
    "/reset-password": { title: "Nova senha | CONTÍNUA", description: "Defina uma nova senha para sua conta de integrações da CONTÍNUA.", text: "" },
    "/.lovable/oauth/consent": { title: "Autorizar integração | CONTÍNUA", description: "Revise e autorize o acesso de um agente às ferramentas da CONTÍNUA.", text: "" },
    "/condominios": {
      title: "CONTÍNUA | Manutenção para condomínios em BH",
      description:
        "Manutenção para condomínios e administradoras em Belo Horizonte, com prestação de contas todo mês: check-up, relatório e Painel de Impacto.",
      text: "",
    },
    "/empresas": {
      title: "CONTÍNUA | Manutenção predial para empresas em BH",
      description:
        "Manutenção predial para empresas que não podem parar em Belo Horizonte: clínicas, academias, escolas e escritórios.",
      text: "",
    },
    "/como-funciona": {
      title: "CONTÍNUA | Como funciona a manutenção por assinatura",
      description:
        "Do check-up inicial à rotina mensal: veja como a CONTÍNUA cuida do seu imóvel em Belo Horizonte e Grande BH e como abrir um chamado.",
      text: "",
    },
    "/check-up": {
      title: "CONTÍNUA | Check-up predial e Relatório de Saúde",
      description:
        "O check-up avalia cada sistema do imóvel em Belo Horizonte e gera o Relatório de Saúde em até 5 dias. Você vê o diagnóstico antes de decidir.",
      text: "",
    },
    "/planos": {
      title: "CONTÍNUA | Planos de manutenção predial por assinatura",
      description:
        "Conheça as soluções Start, Essencial, Operação e Gestão de manutenção predial em Belo Horizonte e Grande BH, com check-up mensal e relatório.",
      text: "",
    },
    "/obras": {
      title: "CONTÍNUA | Obras, laudos e adequações em Minas Gerais",
      description:
        "Obras elétricas, hidráulicas, civis, de estrutura metálica e terraplanagem, laudos e adequações em todo o estado de Minas Gerais, com a mesma equipe.",
      text: "",
    },
    "/projetos": {
      title: "CONTÍNUA | Projetos de engenharia em Minas Gerais",
      description:
        "Projetos elétricos, hidrossanitários, civis e de estrutura metálica, com planta, memorial, lista de materiais e ART, em todo o estado de Minas Gerais.",
      text: "",
    },
    "/compromissos": {
      title: "Compromissos | CONTÍNUA",
      description:
        "Nenhum gasto sem aprovação, causa do problema investigada e prova mensal: os compromissos da CONTÍNUA.",
      text: "",
    },
    "/quem-somos": {
      title: "CONTÍNUA Manutenção Predial | Quem somos",
      description:
        "Conheça a CONTÍNUA, empresa de manutenção predial de Belo Horizonte: cuidamos do seu imóvel para que ele não vire problema.",
      text: "",
    },
    "/perguntas-frequentes": {
      title: "CONTÍNUA | Perguntas frequentes sobre manutenção predial",
      description:
        "Dúvidas sobre o check-up, materiais, prazos de atendimento e como abrir um chamado de manutenção predial em Belo Horizonte.",
      text: "",
    },
    "/contato": {
      title: "CONTÍNUA | Contato e WhatsApp em Belo Horizonte e MG",
      description:
        "Fale com a CONTÍNUA (Belo Horizonte e Minas Gerais): manutenção por assinatura, adequações, implantações e projetos. Envie a mensagem ou chame no WhatsApp.",
      text: "",
    },
    "/privacidade": {
      title: "Privacidade | CONTÍNUA",
      description: "Como a CONTÍNUA trata os dados pessoais e as fotos do imóvel, conforme a LGPD.",
      text: "",
    },
  },

  // ── Condomínios ───────────────────────────────────────────────────────────
  condominios: {
    h1: "Manutenção para condomínios, com prestação de contas todo mês.",
    blocosTitle: "Como a CONTÍNUA ajuda o seu condomínio",
    lead: "Para síndicos, conselhos e administradoras que querem previsibilidade, registro de tudo e menos cobrança dos moradores.",
    dores: {
      title: "O que pesa para quem cuida do prédio",
      items: [
        "Gasto sem previsibilidade e orçamento que estoura na assembleia.",
        "Prestador que some ou que cada hora é um diferente.",
        "Cobrança de moradores por problemas que ninguém registrou.",
        "Memória do prédio que vai embora quando o síndico muda.",
      ],
    },
    blocos: [
      {
        icon: "files",
        title: "A memória do prédio fica no prédio",
        text: "Cada check-up, chamado e serviço executado, ficam registrados em um histórico do imóvel. Quando se troca a gestão, o histórico continua.",
      },
      {
        icon: "door",
        title: "Controle de quem entra",
        text: "Equipe identificada e registro de acesso a cada visita ao condomínio.",
      },
      {
        icon: "wallet",
        title: "Prestação de contas ao conselho",
        text: "Relatório e Painel de Impacto mensais, prontos para levar ao conselho e à assembleia.",
      },
      {
        icon: "clock",
        title: "Previsibilidade no orçamento",
        text: "Mensalidade conhecida em vez de surpresa. O que é obra ou adequação vem em orçamento separado, só com a sua aprovação.",
      },
    ],
    adm: {
      eyebrow: "PARA ADMINISTRADORAS",
      title: "O mesmo padrão em todos os prédios da carteira.",
      text: "Check-up, relatório e Painel de Impacto no mesmo formato para cada condomínio. Você ganha uma prova mensal para mostrar ao síndico e menos prestadores para coordenar.",
    },
  },

  // ── Empresas ──────────────────────────────────────────────────────────────
  empresas: {
    h1: "Manutenção predial para empresas que não podem parar.",
    blocosTitle: "Como a CONTÍNUA ajuda a sua empresa",
    lead: "Para donos e gestores de empresas de todos os portes, com uma ou várias unidades.",
    blocos: [
      {
        icon: "hourglass",
        title: "Operação parada por falha evitável",
        text: "Uma falha pequena, deixada de lado, vira dia de trabalho perdido. O check-up mensal procura o sinal antes da parada.",
      },
      {
        icon: "clock",
        title: "Menos tempo seu com prestador",
        text: "Você não precisa procurar, comparar e cobrar. Um canal único recebe o chamado e acompanha até o fim.",
      },
      {
        icon: "search",
        title: "Prevenção com engenharia",
        text: "Nossa equipe técnica olha a causa do problema e não só o sintoma.",
      },
      {
        icon: "files",
        title: "Tudo documentado",
        text: "Fotos antes e depois de cada serviço e histórico completo do imóvel, do chamado à conclusão.",
      },
    ],
    segmentosTitle: "Para quem é",
    segmentosLead:
      "Atendemos empresas de vários segmentos e portes. Alguns exemplos — se o seu não está na lista, fale com a gente.",
    segmentos: [
      {
        title: "Clínicas e consultórios",
        text: "Sala parada é atendimento perdido. Elétrica e hidráulica precisam funcionar todos os dias.",
      },
      {
        title: "Escolas e creches",
        text: "Muitas pessoas circulando, muito uso e pouco tempo da gestão para cuidar de manutenção.",
      },
      {
        title: "Redes de supermercados",
        text: "Muitas lojas, muitos equipamentos. Um padrão único de cuidado e um histórico por unidade.",
      },
      {
        title: "Farmácias e drogarias",
        text: "Iluminação, climatização e instalações em ordem para atender bem e conservar o que é sensível.",
      },
      {
        title: "Academias",
        text: "Chuveiros, ar-condicionado, iluminação e piso são o que o aluno vê. Falha pequena vira reclamação.",
      },
      {
        title: "Escritórios e coworkings",
        text: "Ambiente em ordem e equipe trabalhando, sem depender de “conhecer alguém” quando algo quebra.",
      },
      {
        title: "Restaurantes e padarias",
        text: "Cozinha e salão funcionando no horário do movimento, com instalações cuidadas antes de falhar.",
      },
      {
        title: "Lojas e centros comerciais",
        text: "Vitrine, iluminação e ar-condicionado em dia para receber o cliente todos os dias.",
      },
      {
        title: "Hotéis e pousadas",
        text: "Quartos e áreas comuns em ordem. O hóspede percebe cada detalhe que falha.",
      },
      {
        title: "Laboratórios e clínicas de imagem",
        text: "Instalações que precisam de estabilidade, com acompanhamento documentado.",
      },
      {
        title: "Oficinas e concessionárias",
        text: "Estrutura de trabalho segura e funcionando, sem parar a operação por falha evitável.",
      },
      {
        title: "Galpões e pequenas indústrias",
        text: "Elétrica, cobertura e infraestrutura acompanhadas por rotina, não só quando algo para.",
      },
    ],
  },

  // ── Como funciona ─────────────────────────────────────────────────────────
  comoFunciona: {
    h1: "Como funciona: do check-up à rotina mensal.",
    lead: "Você vê o diagnóstico antes de decidir. Só depois escolhe o plano.",
    abertura: {
      label: "Antes da rotina",
      titleA: "Primeiro o ",
      titleHl: "diagnóstico",
      titleB: ". Depois, a rotina.",
      text: "Na CONTÍNUA, você não contrata no escuro. Um técnico especializado visita o imóvel, avalia cada sistema com você e entrega o relatório em até 5 dias. Só depois você escolhe o plano que resolve o que o imóvel realmente precisa. A partir daí, a manutenção segue uma rotina mensal, com tudo registrado.",
      etapas: [
        { title: "Check-up inicial", text: "Visita técnica ao imóvel." },
        { title: "Relatório de Saúde do Imóvel", text: "Em até 5 dias." },
        { title: "Você escolhe o plano", text: "Nenhum gasto sem aprovação." },
      ],
      ponte: "Depois disso, começa a rotina mensal.",
    },
    rotinaTitle: "Rotina mensal",
    rotina: [
      {
        title: "Check-up mensal",
        text: "Feito por técnico especializado e incluso em todos os planos.",
      },
      { title: "Atendimento de chamados", text: "Pelo canal oficial, com prioridade de P1 a P4." },
      {
        title: "Execução",
        text: "Equipe técnica identificada, com foto antes e depois, descrição do serviço e registro no relatório.",
      },
      {
        title: "Relatório mensal e Painel de Impacto",
        text: "A evolução do imóvel em números, com comparação com o mês anterior.",
      },
      {
        title: "Revisão do plano",
        text: "Conversa com base nos números: manter, ajustar ou mudar o plano.",
      },
    ],
    prova: {
      title: "Você não precisa acreditar. Você vê todo mês.",
      subtitle: "O relatório mensal mostra o que mudou no imóvel, e não só o que foi feito.",
      text: "O relatório mensal mostra o que mudou no imóvel, e não só o que foi feito.",
      relatorio: {
        titulo: "Relatório de Saúde do Imóvel · mês de exemplo",
        resumoTitulo: "Resumo do mês",
        resumo: [
          { label: "Regular", valor: "3", tom: "regular" },
          { label: "Atenção", valor: "2", tom: "atencao" },
          { label: "Prioritário", valor: "1", tom: "prioritario" },
        ],
        sistemasTitulo: "Situação por sistema",
        sistemas: [
          {
            nome: "Elétrica",
            status: "Regular",
            tom: "regular",
            mudanca: "Estável",
            nota: "Quadros e iluminação de áreas comuns sem ocorrências.",
          },
          {
            nome: "Hidráulica",
            status: "Atenção",
            tom: "atencao",
            mudanca: "Piorou",
            nota: "Vazamento recorrente no barrilete; causa em investigação.",
          },
          {
            nome: "Pintura",
            status: "Prioritário",
            tom: "prioritario",
            mudanca: "Nova",
            nota: "Infiltração com descascamento na fachada lateral.",
          },
          {
            nome: "Civil e alvenaria",
            status: "Regular",
            tom: "regular",
            mudanca: "Melhorou",
            nota: "Trincas da garagem tratadas e acompanhadas.",
          },
          {
            nome: "Gesso e acabamentos",
            status: "Atenção",
            tom: "atencao",
            mudanca: "Estável",
            nota: "Forro do hall com manchas leves, em observação.",
          },
        ],
        fotosTitulo: "Registro do mês",
        fotos: "Cada ponto registrado com fotos, do chamado ao fim.",
        proximosTitulo: "Próximos passos",
        proximos: [
          "Orçamento da infiltração na fachada, para a sua aprovação.",
          "Investigar a causa do vazamento no barrilete.",
          "Reavaliar o forro do hall no próximo check-up.",
        ],
        legenda: "Status de cada ponto: Nova, Estável, Melhorou, Piorou, Resolvida.",
        nota: "Exemplo ilustrativo, dados fictícios.",
      },
    },
    prioridadesTitle: "Prioridades dos chamados",
    prioridadesCols: ["Nível", "Quando", "Exemplos", "Prazo para iniciar"],
    prioridades: [
      {
        nivel: "P1",
        nome: "Crítico",
        prazo: "até 3 horas",
        quando: "Risco relevante, dano progressivo ou interrupção essencial.",
        ex: "Cheiro de gás, curto-circuito, vazamento grande.",
      },
      {
        nivel: "P2",
        nome: "Alto",
        prazo: "até 5 horas",
        quando: "Impacto importante, sem ser P1.",
        ex: "Vazamento ativo, porta de acesso que não tranca.",
      },
      {
        nivel: "P3",
        nome: "Normal",
        prazo: "até 5 dias úteis",
        quando: "Reparo necessário que pode ser programado.",
        ex: "Torneira pingando, luminária queimada.",
      },
      {
        nivel: "P4",
        nome: "Programável",
        prazo: "até 10 dias úteis",
        quando: "Estética, melhoria, preventiva ou item que pode ser agrupado.",
        ex: "Pintura localizada, pequenos ajustes.",
      },
    ],
    prioridadesNota:
      "Os prazos são de início do atendimento: P1 até 3 horas, P2 até 5 horas, P3 até 5 dias úteis e P4 até 10 dias úteis. A solução pode depender de peça, especialista, acesso ou autorização.",
    foraEscopo: {
      title: "Serviços fora do escopo do plano",
      text: "Quando a demanda passa do escopo do plano, ela vira um orçamento separado, com escopo, preço e prazo próprios. Nada é feito sem a sua aprovação.",
    },
  },

  // ── Aviso de segurança e aviso de laudo ───────────────────────────────────
  safety:
    "Em risco imediato (gás, fumaça, choque elétrico, risco estrutural), ligue 193 (Bombeiros) ou 192 (SAMU).",
  laudoAviso: "O check-up é uma inspeção visual não invasiva e não substitui laudo técnico.",

  // ── Check-up ──────────────────────────────────────────────────────────────
  checkup: {
    h1: "Check-up e Relatório de Saúde do Imóvel.",
    lead: "Um olhar técnico sobre cada sistema do imóvel, com o resultado entregue em até 5 dias. Você vê o diagnóstico antes de decidir.",
    avaliaTitle: "O que o check-up avalia",
    avalia: [
      {
        icon: "zap",
        title: "Elétrica",
        text: "Quadros, disjuntores, fiação aparente, tomadas, iluminação.",
      },
      {
        icon: "droplets",
        title: "Hidráulica e sanitários",
        text: "Vazamentos, registros, reservatórios, bombas, louças e metais.",
      },
      {
        icon: "hammer",
        title: "Civil e acabamentos",
        text: "Pisos, paredes, forros, infiltrações, trincas aparentes, pintura.",
      },
      {
        icon: "doorOpen",
        title: "Portas, janelas e ferragens",
        text: "Fechaduras, dobradiças, vedação, funcionamento.",
      },
      {
        icon: "building",
        title: "Fachada e áreas externas",
        text: "Revestimentos, calçadas, coberturas, portões.",
      },
      {
        icon: "lifebuoy",
        title: "Condições aparentes de segurança",
        text: "Riscos visíveis para as pessoas e para o patrimônio.",
      },
      { icon: "cpu", title: "Sistemas especiais", text: "Ar-condicionado e demais equipamentos." },
      {
        icon: "search",
        title: "Necessidade de especialista",
        text: "Quando o caso pede laudo ou profissional específico, o relatório indica.",
      },
    ],
    classificacaoTitle: "Como cada ponto é classificado",
    classificacao: [
      { nome: "Regular", texto: "Em ordem. Segue no acompanhamento de rotina.", tom: "regular" },
      { nome: "Atenção", texto: "Precisa de ação planejada antes de piorar.", tom: "atencao" },
      {
        nome: "Prioritário",
        texto: "Pede ação logo, por risco ou dano em andamento.",
        tom: "prioritario",
      },
    ],
    relatorioTitle: "Relatório de Saúde do Imóvel",
    relatorioLead:
      "Entregue em até 5 dias após o check-up, com fotos, classificação por sistema, prioridades e plano de ação.",
    relatorioExemplo: {
      titulo: "Relatório de Check-up do Imóvel",
      sub: "Inspeção visual, não invasiva, com prioridades e plano de ação. Dados fictícios para demonstração.",
      meta: [
        { label: "Imóvel", valor: "Condomínio Exemplo" },
        { label: "Tipo", valor: "Residencial, 12 andares" },
        { label: "Data da visita", valor: "__/__/____" },
        { label: "Responsável", valor: "Técnico especializado CONTÍNUA" },
      ],
      resumoTitle: "Resumo executivo",
      contagens: [
        { n: "14", nome: "Regular", nota: "Sem ação imediata", tom: "regular" },
        { n: "6", nome: "Atenção", nota: "Planejar em até 90 dias", tom: "atencao" },
        { n: "2", nome: "Prioritário", nota: "Agir em até 30 dias", tom: "prioritario" },
      ],
      resumoTexto:
        "O imóvel está em condição geral estável. Dois itens exigem ação imediata, um elétrico e um hidráulico, e seis pedem planejamento. Nenhum deles é urgência de risco iminente.",
      sistemasTitle: "Situação por sistema",
      colunasSistema: ["Sistema", "Principais pontos verificados", "Classe"],
      sistemas: [
        {
          nome: "Elétrico",
          pontos: "Quadros, disjuntores, DR, aterramento, iluminação de emergência",
          status: "Prioritário",
          tom: "prioritario",
        },
        {
          nome: "Hidráulico",
          pontos: "Reservatórios, bombas, registros, vazamentos aparentes",
          status: "Prioritário",
          tom: "prioritario",
        },
        {
          nome: "Civil",
          pontos: "Fachada, cobertura, impermeabilização, esquadrias",
          status: "Atenção",
          tom: "atencao",
        },
        {
          nome: "Incêndio e segurança",
          pontos: "Extintores, sinalização, rotas de saída, AVCB",
          status: "Regular",
          tom: "regular",
        },
        {
          nome: "Climatização e elevadores",
          pontos: "Plano de manutenção, check-ups e contratos em dia",
          status: "Regular",
          tom: "regular",
        },
        {
          nome: "Documentação",
          pontos: "Manual do imóvel, plano de manutenção e check-ups",
          status: "Atenção",
          tom: "atencao",
        },
      ],
      legendaClasses:
        "Como lemos as classes. Regular: condição adequada. Atenção: degradação em curso, planejar. Prioritário: pode causar dano, parada ou risco, agir logo.",
      anomaliasTitle: "Anomalias priorizadas",
      colunasAnomalia: ["#", "Local e achado", "Referência", "Prioridade", "Prazo"],
      anomalias: [
        {
          n: "1",
          achado: "Quadro do subsolo: fiação exposta e identificação dos circuitos ausente",
          ref: "NBR 5410 · NR-10",
          prior: "P2",
          prazo: "até 7 dias",
        },
        {
          n: "2",
          achado: "Casa de bombas: vazamento na válvula de recalque",
          ref: "NBR 5626",
          prior: "P2",
          prazo: "até 30 dias",
        },
        {
          n: "3",
          achado: "Cobertura: impermeabilização com fissuras e ralos parcialmente obstruídos",
          ref: "NBR 5674",
          prior: "P3",
          prazo: "30 a 90 dias",
        },
        {
          n: "4",
          achado: "Fachada: trincas pontuais em reboco, sem desplacamento",
          ref: "NBR 5674 · NBR 16747",
          prior: "P3",
          prazo: "30 a 90 dias",
        },
        {
          n: "5",
          achado: "Plano de manutenção desatualizado",
          ref: "NBR 5674",
          prior: "P4",
          prazo: "até 10 dias",
        },
      ],
      legendaPrioridades:
        "P1 crítico, P2 alto, P3 normal, P4 programável (até 10 dias). Prazos são regra da CONTÍNUA, não da norma.",
      planoTitulo: "Plano de ação",
      colunasPlano: ["Horizonte", "O que fazer", "Tipo"],
      plano: [
        {
          prazo: "0 a 7 dias",
          item: "Organizar e identificar o quadro do subsolo e corrigir a fiação exposta",
          tipo: "Manutenção",
        },
        {
          prazo: "8 a 30 dias",
          item: "Trocar a válvula de recalque e revisar a casa de bombas",
          tipo: "Reparo",
        },
        {
          prazo: "30 a 90 dias",
          item: "Tratar a impermeabilização e as trincas, avaliar com especialista se necessário",
          tipo: "Reparo e especialista",
        },
      ],
      indicacaoTitle: "Indicação de plano CONTÍNUA",
      indicacao:
        "Com 8 itens abertos e rotina de manutenção a organizar, a indicação deste exemplo é o plano Essencial. Valores constam na proposta. O check-up mensal feito por técnico especializado é incluso em todos os planos.",
      limitacoesTitle: "Limitações",
      limitacoes:
        "Este relatório resulta de check-up visual, não invasivo e por amostragem. Não é laudo técnico nem inspeção predial formal, e reflete as condições da data da visita. Itens que exigem profissional habilitado estão indicados.",
      assinaturas: [
        "Técnico especializado CONTÍNUA",
        "Engenharia CONTÍNUA · CREA-MG nº ____",
        "Recebimento do cliente",
      ],
    },
    painelTitle: "Painel de Impacto, a prova mensal",
    painelLead:
      "Vem junto com o relatório mensal e mostra o que mudou no imóvel. Cada ponto recebe um status: Nova, Estável, Melhorou, Piorou ou Resolvida.",
  },

  // ── Planos ────────────────────────────────────────────────────────────────
  solucoes: {
    fale: "Fale conosco",
    checkupLink: "Ou comece pelo check-up do seu imóvel",
  },
  // ── Projetos de engenharia (/projetos) ───────────────────────────────────
  // Rascunho: itens marcados [CONFIRMAR] precisam de resposta antes de publicar.
  projetosPagina: {
    fotoAlt: "Mesa com projetos impressos, notebook, capacete de obra e trena em um escritório de engenharia.",
    h1: "Projetos de engenharia em todo o estado de Minas Gerais",
    lead: "Elétrico, hidrossanitário, civil e estrutura metálica. Projetamos e, se você quiser, executamos com a mesma equipe.",
    mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre um projeto de engenharia.",
    botao: "Fale conosco",
    botaoRealizados: "Ver projetos realizados",
    atalhosLabel: "Disciplinas de projeto",
    incluiTitulo: "O que inclui",
    quandoTitulo: "Quando você precisa",
    disciplinas: [
      {
        id: "eletrico",
        nome: "Elétrico",
        fotoAlt: "Projeto elétrico: engenheiro analisa no monitor o diagrama de um quadro elétrico, com a planta impressa e um multímetro sobre a mesa.",
        inclui: [
          "Projetos em baixa e média tensão",
          "Instalações elétricas",
          "Ampliação de carga",
          "Subestação",
          "Projeto de SPDA (proteção contra descargas atmosféricas)",
        ],
        quando: [
          "Vai aumentar a carga elétrica do imóvel.",
          "Vai instalar novos equipamentos.",
          "Vai implantar ou reformar uma subestação.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre um projeto elétrico.",
        botao: "Falar sobre projeto elétrico",
        obra: { label: "Ver obras de elétrica", hash: "eletrica" },
      },
      {
        id: "hidrossanitario",
        nome: "Hidrossanitário",
        fotoAlt: "Projeto hidrossanitário: engenheira revisa uma planta com o traçado das tubulações de água e esgoto.",
        inclui: ["Água fria", "Esgoto", "Drenagem"],
        quando: [
          "Precisa de um novo ponto de água ou esgoto.",
          "Tem problema de drenagem em garagem, subsolo ou área externa.",
          "Vai fazer uma reforma que mexe em tubulação.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre um projeto hidrossanitário.",
        botao: "Falar sobre projeto hidrossanitário",
        obra: { label: "Ver obras de hidráulica", hash: "hidraulica" },
      },
      {
        id: "civil",
        nome: "Civil",
        fotoAlt: "Projeto civil: dois engenheiros marcam a mudança de layout na planta baixa de um espaço comercial.",
        inclui: ["Adaptação de espaços", "Adequações"],
        quando: [
          "Vai mudar o layout do espaço.",
          "Precisa dividir ou abrir ambientes.",
          "Recebeu uma pendência civil apontada em vistoria.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre um projeto civil.",
        botao: "Falar sobre projeto civil",
        obra: { label: "Ver obras de alvenaria e civil", hash: "alvenaria" },
      },
      {
        id: "estrutura-metalica",
        nome: "Estrutura metálica",
        fotoAlt: "Projeto de estrutura metálica: engenheiro analisa no computador o modelo 3D de um mezanino com escada e guarda-corpo.",
        inclui: ["Coberturas", "Mezaninos", "Escadas", "Passarelas", "Guarda-corpos"],
        quando: [
          "Vai cobrir uma área.",
          "Quer ganhar espaço com um mezanino.",
          "Precisa de acesso com segurança por escada, passarela ou guarda-corpo.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre um projeto de estrutura metálica.",
        botao: "Falar sobre projeto de estrutura metálica",
        obra: { label: "Ver obras de estrutura metálica", hash: "estrutura-metalica" },
      },
    ],
    porque: {
      titulo: "Por que projetar antes",
      itens: [
        { icone: "regularizar", title: "Regularização do imóvel", text: "O projeto é a base para regularizar o imóvel." },
        {
          icone: "vistoria",
          title: "Correção de pendências de vistoria",
          text: "Com o projeto, as pendências apontadas em vistorias são corrigidas do jeito certo.",
        },
        { icone: "retrabalho", title: "Menos retrabalho na obra", text: "A obra segue o que foi projetado, com menos refação." },
      ],
    },
    recebe: {
      titulo: "O que você recebe",
      itens: [
        { icone: "planta", text: "Planta" },
        { icone: "memorial", text: "Memorial descritivo" },
        { icone: "lista", text: "Lista de materiais e quantitativos" },
        { icone: "art", text: "ART (Anotação de Responsabilidade Técnica)" },
        { icone: "arquivos", text: "Arquivos em PDF e DWG" },
      ],
    },
    comoFunciona: {
      titulo: "Como funciona",
      passos: [
        { title: "Visita técnica", text: "Nossa equipe vai ao imóvel." },
        { title: "Entendimento da necessidade", text: "Entendemos com você o que precisa ser projetado." },
        { title: "Projeto", text: "Nossa equipe de engenharia desenvolve o projeto." },
        { title: "Revisão com você", text: "Revisamos o projeto junto com você." },
        {
          title: "Entrega",
          text: "Com planta, memorial descritivo, lista de materiais, ART e arquivos em PDF e DWG.",
        },
        { title: "Execução, se você quiser", text: "A obra pode ser feita pela mesma equipe.", link: "Ver obras e adequações" },
      ],
    },
    diferencial:
      "Elétrico, hidrossanitário, civil e estrutura metálica feitos pela mesma equipe: um projeto conversa com o outro, e a obra segue o que foi projetado.",
    realizados: {
      titulo: "Projetos realizados",
      texto: "Projeto e obra pronta, lado a lado. Plantas com dados do cliente e do responsável técnico borrados.",
      projeto: "Projeto",
      obra: "Obra pronta",
      rotulos: { tipo: "Imóvel", regiao: "Região", disciplina: "Disciplina", problema: "Problema resolvido" },
      casos: [
        {
          tipo: "[CONFIRMAR tipo de imóvel]",
          regiao: "[CONFIRMAR região]",
          disciplina: "[CONFIRMAR disciplina]",
          problema: "[CONFIRMAR problema resolvido]",
        },
        {
          tipo: "[CONFIRMAR tipo de imóvel]",
          regiao: "[CONFIRMAR região]",
          disciplina: "[CONFIRMAR disciplina]",
          problema: "[CONFIRMAR problema resolvido]",
        },
        {
          tipo: "[CONFIRMAR tipo de imóvel]",
          regiao: "[CONFIRMAR região]",
          disciplina: "[CONFIRMAR disciplina]",
          problema: "[CONFIRMAR problema resolvido]",
        },
      ] as { tipo: string; regiao: string; disciplina: string; problema: string }[],
    },
    paraQuem: {
      titulo: "Para quem",
      itens: [
        {
          title: "Condomínios e administradoras",
          exemplo: "Ex.: projeto para corrigir uma pendência apontada na vistoria do prédio.",
        },
        {
          title: "Empresas e indústrias",
          exemplo: "Ex.: projeto elétrico para ampliar a carga e instalar novos equipamentos.",
        },
        {
          title: "Quem vai implantar, reformar ou adequar um imóvel",
          exemplo: "Ex.: projeto para mudar o layout de uma loja e transformá-la em escritório.",
        },
      ],
    },
    faqTitulo: "Perguntas sobre projetos",
    faq: [
      {
        q: "Posso contratar só o projeto?",
        a: "Sim. Você pode contratar só o projeto ou projeto e obra com a mesma equipe.",
      },
      { q: "Vocês emitem ART?", a: "Sim. Todo projeto é entregue com ART." },
      {
        q: "Em que formato recebo o projeto?",
        a: "Em PDF e DWG, com planta, memorial descritivo e lista de materiais e quantitativos.",
      },
      {
        q: "O projeto ajuda a resolver uma pendência de vistoria?",
        a: "Sim. O projeto é a base para regularizar o imóvel e corrigir pendências apontadas em vistorias.",
      },
      { q: "Vocês atendem fora de Belo Horizonte?", a: "Sim. Atendemos todo o estado de Minas Gerais." },
      { q: "Preciso do projeto antes de pedir o orçamento da obra?", a: "[CONFIRMAR]" },
    ],
    fecho: {
      title: "Conte o que você precisa projetar",
      text: "Marcamos uma visita técnica, entendemos a necessidade com você e enviamos a proposta. Nada é executado sem a sua aprovação.",
      botao: "Fale conosco",
    },
  },
  // ── Obras e adequações (/obras; /adequacoes e /novas-implantacoes redirecionam) ────────────────────────────
  // Rascunho: tudo marcado [CONFIRMAR] precisa de resposta antes de publicar.
  obras: {
    fotoAlt: "Engenheiro com tablet conversa com dois técnicos em um galpão com mezanino metálico e eletrocalhas recém-instaladas, em obra de implantação.",
    h1: "Obras, laudos e adequações em todo o estado de Minas Gerais",
    lead: "Obras executadas pela nossa própria equipe de engenharia.",
    mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre uma obra.",
    botao: "Fale conosco",
    botaoObras: "Ver obras realizadas",
    destaque: {
      texto: "Recebeu um apontamento ou notificação de vistoria? Fale com a gente.",
      botao: "Fale conosco",
      mensagem: "Olá! Vim pelo site da CONTÍNUA e recebi um apontamento de vistoria.",
    },
    atalhosLabel: "Frentes de obra",
    fazemosTitulo: "O que fazemos",
    quandoTitulo: "Quando você precisa",
    frentes: [
      {
        id: "eletrica",
        nome: "Elétrica",
        fotoAlt: "Eletricista organiza os cabos de um painel elétrico novo, com cadeado de bloqueio, ao lado de cubículos de média tensão, em obra elétrica.",
        fazemos: [
          "Instalações em baixa e média tensão",
          "Ampliação de carga",
          "Subestação",
          "Laudo e instalação de SPDA (proteção contra descargas atmosféricas)",
        ],
        quando: [
          "Novos equipamentos e a carga elétrica atual não comporta.",
          "Ampliação ou novo espaço que precisa de instalação elétrica.",
          "Imóvel que precisa de subestação ou de SPDA.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre uma obra de elétrica.",
        botao: "Falar sobre elétrica",
      },
      {
        id: "hidraulica",
        nome: "Hidráulica",
        fotoAlt: "Encanador fixa tubulações de PVC em um shaft de prédio em construção, em obra hidráulica.",
        fazemos: ["Água fria", "Esgoto", "Drenagem"],
        quando: [
          "Novo ambiente que precisa de pontos de água e esgoto.",
          "Água de chuva que acumula ou escoa para onde não deve.",
          "Rede antiga que precisa ser refeita.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre uma obra de hidráulica.",
        botao: "Falar sobre hidráulica",
      },
      {
        id: "alvenaria",
        nome: "Alvenaria e civil",
        fotoAlt: "Pedreiro assenta blocos de concreto guiado por linha de nylon para dividir uma sala comercial, em obra de alvenaria e civil.",
        fazemos: ["Divisão de ambientes", "Abertura de ambientes", "Adaptação de espaços"],
        quando: [
          "Precisa separar uma sala ou criar um ambiente novo.",
          "Quer integrar ambientes abrindo uma parede.",
          "O espaço vai mudar de uso, como uma loja que vira escritório.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre uma obra de alvenaria e civil.",
        botao: "Falar sobre alvenaria e civil",
      },
      {
        id: "estrutura-metalica",
        nome: "Estrutura metálica",
        fotoAlt: "Montadores com cinto de segurança fixam as vigas de um mezanino metálico com escada e guarda-corpo, em obra de estrutura metálica.",
        fazemos: [
          "Coberturas",
          "Mezaninos",
          "Escadas e passarelas",
          "Guarda-corpos",
          "Serralheria",
          "Manutenção de estruturas existentes",
        ],
        quando: [
          "Precisa ganhar área com um mezanino.",
          "Garagem ou área externa que precisa de cobertura.",
          "Estrutura existente com ferrugem ou guarda-corpo danificado.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre uma obra de estrutura metálica.",
        botao: "Falar sobre estrutura metálica",
      },
      {
        id: "terraplanagem",
        nome: "Terraplanagem",
        fotoAlt: "Minicarregadeira nivela um terreno de terra vermelha com estacas de marcação, acompanhada por um técnico, em obra de terraplanagem.",
        // [CONFIRMAR] o que entra em terraplanagem e quando o cliente precisa. Vazio = não aparece.
        fazemos: [] as string[],
        quando: [] as string[],
        chamada: "Conte o que o terreno precisa. Nossa equipe avalia o local e envia a proposta.",
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero falar sobre terraplanagem.",
        botao: "Falar sobre terraplanagem",
      },
      {
        id: "laudos-adequacoes",
        nome: "Laudos e adequações",
        fotoAlt: "Técnico mede com ponteira de teste as conexões de um quadro elétrico, em serviço de laudo e adequação.",
        fazemos: [
          "Laudo SPDA",
          "Laudo de instalações elétricas",
          "Laudo de instalações civis",
          "Adequação elétrica, hidráulica e civil",
          "Adequação a normas técnicas",
          "Correção de pendências de laudos, vistorias e notificações",
        ],
        quando: [
          "Recebeu um apontamento ou notificação de vistoria.",
          "Quer se antecipar antes da próxima vistoria.",
          "Instalações antigas que precisam ser atualizadas e regularizadas.",
        ],
        mensagem: "Olá! Vim pelo site da CONTÍNUA e quero saber mais sobre laudos e adequações.",
        botao: "Falar sobre laudos e adequações",
      },
    ],
    faixa: "Da visita técnica à entrega, com a mesma equipe.",
    faixaAlt: "Engenheiro confere a planta impressa diante de eletrocalhas e tubulações instaladas no teto, em obra de implantação.",
    realizadas: {
      titulo: "Obras realizadas",
      texto: "Antes e depois de obras da CONTÍNUA, sem identificação do cliente.",
      arraste: "Arraste para comparar o antes e o depois",
      antes: "Antes",
      depois: "Depois",
      rotulos: { tipo: "Imóvel", regiao: "Região", escopo: "Escopo" },
      // Obras reais (antes/depois), sem nome de cliente. Vazio = a seção e o botão "Ver obras realizadas" não aparecem.
      casos: [] as { tipo: string; regiao: string; escopo: string }[],
    },
    comoFunciona: {
      titulo: "Como funciona a obra",
      passos: [
        { title: "Visita técnica", text: "Nossa equipe vai ao imóvel e entende o que precisa ser feito." },
        { title: "Orçamento aprovado", text: "Você recebe escopo e preço. A obra só começa com a sua aprovação." },
        { title: "Execução", text: "Nossa própria equipe executa a obra." },
        { title: "Entrega", text: "Obra concluída e entregue a você." },
      ],
    },
    diferenciais: {
      titulo: "Por que fazer a obra com a CONTÍNUA",
      itens: [
        {
          icone: "prancheta",
          title: "Engenharia própria",
          text: "A obra é conduzida pela nossa própria equipe de engenharia.",
        },
        {
          icone: "aprovado",
          title: "Nada começa sem orçamento aprovado",
          text: "Você recebe escopo e preço antes. A obra só começa com o seu sim.",
        },
        {
          icone: "mapa",
          title: "Todo o estado de Minas Gerais",
          text: "Obras, adequações e implantações em todo o estado de Minas Gerais.",
        },
      ],
    },
    paraQuem: {
      titulo: "Para quem",
      itens: [
        {
          title: "Condomínios e administradoras",
          exemplo: "Ex.: construir a cobertura metálica da garagem ou adaptar um espaço comum.",
        },
        {
          title: "Empresas e indústrias",
          exemplo: "Ex.: ampliar a carga elétrica para novos equipamentos ou montar um mezanino no galpão.",
        },
      ],
    },
    /** FAQ de obras guardado: falta confirmar respostas (imóvel em uso, ART). */
    mostrarFaq: false,
    faqTitulo: "Perguntas sobre obras",
    faq: [
      {
        q: "Vocês fazem só uma parte da obra?",
        a: "Sim. Você escolhe se a CONTÍNUA executa a obra completa ou só uma parte.",
      },
      {
        q: "Vocês atendem fora de Belo Horizonte?",
        a: "Sim. Obras, adequações e implantações atendemos em todo o estado de Minas Gerais.",
      },
      {
        q: "Como é o orçamento?",
        a: "Marcamos uma visita técnica, entendemos o escopo com você e enviamos a proposta. Nada é executado sem a sua aprovação.",
      },
    ],
    fecho: {
      title: "Conte o que seu imóvel precisa",
      text: "Marcamos uma visita técnica, entendemos o escopo com você e enviamos a proposta. Nada é executado sem a sua aprovação.",
      botao: "Fale conosco",
    },
  },
  planosPagina: {
    h1: "Manutenção de ativos prediais por assinatura",
    cardsTitle: "Quatro soluções para o seu imóvel",
    lead: "Um único contrato para cuidar dos ativos do seu imóvel. Facilities e field service em civil, elétrica, hidráulica, mecânica e ar condicionado.",
    saibaMais: "Saiba mais",
    /** Itens que aparecem ao abrir "Saiba mais" em cada plano. Vazio = o link não aparece. */
    saibaMaisItens: {
      start: [] as string[],
      essencial: [] as string[],
      operacao: [] as string[],
      gestao: [] as string[],
    } as Record<string, string[]>,
    aPartirDe: "a partir de",
    porMes: "/mês",
    franquiaLabel: "Franquia por mês",
    rolloverLabel: "Horas que passam para o mês seguinte",
    servicos: {
      title: "Serviços atendidos",
      itens: [
        { title: "Civil", text: "Reparos, acabamentos, pintura e impermeabilização." },
        { title: "Elétrica", text: "Quadros, iluminação, tomadas e proteção." },
        { title: "Hidráulica", text: "Vazamentos, bombas, reservatórios e esgoto." },
        { title: "Mecânica", text: "Portões, motores e equipamentos." },
        { title: "Ar condicionado", text: "Limpeza, preventiva e corretiva." },
      ],
    },
    fieldService: {
      title: "Field service: o que está incluso",
      texto: "O técnico vai até o seu imóvel e cuida do chamado do início ao fim.",
      itens: [
        "Abertura e acompanhamento de chamados pelo canal único",
        "Ordem de serviço (OS) para cada atendimento",
        "Triagem por prioridade, de P1 a P4",
        "Técnico no local para execução em campo",
        "Check-up mensal do imóvel",
        "Manutenção preventiva programada",
        "Manutenção corretiva",
        "Fechamento do chamado com registro do que foi feito",
        "Relatório mensal com Painel de Impacto",
      ],
    },
    rolloverNota: "Até 20% da franquia não usada passa para o mês seguinte.",
    fora: {
      title: "O que não está na mensalidade",
      itens: [
        {
          title: "Materiais",
          text: "São do cliente. A CONTÍNUA fornece só miscelâneas, como fita isolante, bucha, parafuso e terminal.",
        },
        { title: "Obras e adequações", text: "Só com orçamento aprovado por você." },
        {
          title: "Regularização Inicial",
          text: "Problemas antigos encontrados no check-up são orçados à parte.",
        },
        {
          title: "Serviços fora do escopo do plano",
          text: "Combinados antes, sempre com a sua aprovação.",
        },
      ],
    },
    ancora: {
      title: "Quanto custa comprar separado",
      nota: "Faixas de referência de mercado, sujeitas a variação.",
      premissa: "*Premissa: 10 chamados por mês, 2 urgências e 1 a 2 horas de engenheiro.",
      mensagem: "Mesmo dinheiro, outro nível.",
      texto:
        "Comprar avulso resolve o chamado. A assinatura acrescenta prevenção, organização, engenharia e prova mensal.",
    },
  },

  // ── Calculadora ───────────────────────────────────────────────────────────
  calculadora: {
    title: "Qual é o impacto no seu imóvel?",
    lead: "Informe os seus números. O cálculo acontece no seu navegador e nada é enviado.",
    campos: {
      gasto: {
        label: "Gasto com reparos e urgências nos últimos 12 meses (R$)",
        placeholder: "ex.: 18000",
      },
      horas: { label: "Horas por mês com prestadores e orçamentos", placeholder: "ex.: 10" },
      valorHora: { label: "Valor da sua hora (R$)", placeholder: "ex.: 80" },
      paradas: { label: "Vezes no ano em que algo ficou parado (opcional)", placeholder: "ex.: 3" },
      custoParada: {
        label: "Custo estimado de cada parada (R$, opcional)",
        placeholder: "ex.: 1500",
      },
    },
    calcular: "Calcular",
    resultadoTitle: "Custo anual estimado da manutenção reativa",
    linhas: {
      gasto: "Reparos e urgências",
      tempo: "Seu tempo (horas × valor da hora × 12)",
      paradas: "Paradas (vezes × custo)",
      total: "Total estimado por ano",
    },
    semPrecos: "Leve esses números para o check-up e compare com a proposta.",
    comPrecos: {
      maior:
        "O plano {plano} custa {valor} por ano, com valor previsível todo mês. Hoje a sua estimativa é de {reativo} por ano, sem previsibilidade.",
      menor:
        "O plano {plano} custa {valor} por ano, acima da sua estimativa de hoje ({reativo}). O que você ganha é previsibilidade, prevenção e registro de tudo no imóvel.",
    },
    rotulo:
      "Estimativa ilustrativa, baseada nos números que você informou. Não é proposta comercial.",
    cta: "Fale conosco",
    whatsapp: "Receber esta simulação no WhatsApp",
    erro: "Preencha ao menos o gasto, as horas e o valor da sua hora.",
  },

  // ── Compromissos ──────────────────────────────────────────────────────────
  compromissosPagina: {
    h1: "Nossos compromissos.",
    listaTitle: "Os seis compromissos",
    lead: "Regras simples, que valem para todo cliente, em qualquer plano.",
    itens: [
      {
        icon: "wallet",
        title: "Nenhum gasto sem aprovação",
        text: "Obras, adequações e serviços fora do escopo do plano só acontecem depois do seu “sim”, com escopo e preço combinados.",
      },
      {
        icon: "search",
        title: "Causa, não sintoma",
        text: "Quando um problema volta, investigamos até a causa, em vez de repetir o mesmo reparo.",
      },
      {
        icon: "files",
        title: "Prova mensal",
        text: "Todo mês, relatório e Painel de Impacto mostram o que mudou no imóvel, inclusive o que piorou.",
      },
      {
        icon: "door",
        title: "Quem entra no seu imóvel",
        text: "Equipe identificada e registro de cada acesso ao imóvel.",
      },
      {
        icon: "lifebuoy",
        title: "Escopo claro",
        text: "Você sabe o que está e o que não está no plano antes de contratar.",
      },
      {
        icon: "shield",
        title: "Seus dados",
        text: "Tratamos dados e fotos do imóvel conforme a LGPD, só para prestar o serviço. Veja a Política de Privacidade.",
      },
    ],
    privacidadeLink: "Ler a Política de Privacidade",
  },

  // ── Quem somos ────────────────────────────────────────────────────────────
  quemSomos: {
    h1: "Somos a CONTÍNUA.",
    lead: "A tranquilidade de ter com quem contar.",
    historia: [
      "Uma empresa brasileira que oferece soluções em serviços técnicos especializados de manutenção de ativos.",
      "Conectamos cada demanda à solução, centralizando o atendimento em um só canal, com agilidade e senso de urgência para cuidar do que não pode esperar.",
      "Para você, gestor, a confiança de ter alguém à frente das demandas e ao seu lado nas decisões. Presença para assumir junto. Compromisso para resolver.",
    ],
    atrasTitle: "Quem está por trás",
    atras:
      "A CONTÍNUA é conduzida por dois sócios que vêm da obra e da engenharia: um da área elétrica e outro da engenharia civil. Contamos com equipe técnica qualificada para realizar o check-up e as manutenções, olhamos para a causa do problema e respondemos pelo resultado.",
    compromisso:
      "Nosso compromisso é que o seu imóvel funcione hoje e continue funcionando amanhã.",
    socios: [
      // linkedin: preencher só quando houver a URL (sem URL, o link não aparece).
      {
        nome: "Gilliard Soares",
        iniciais: "GS",
        formacao: "Diretor de Novos Negócios",
        linkedin: "",
      },
      { nome: "Gustavo Laube", iniciais: "GL", formacao: "Diretor de Operações", linkedin: "" },
    ],
    sociosTitle: "Os sócios",
    bioGilliard:
      "Gilliard traz anos de experiência em obras e manutenção elétrica de médio e grande porte.",
    missaoTitle: "Missão",
    missao:
      "Manter o imóvel do cliente funcionando, com prevenção, organização e prova mensal de resultado, para que ele gaste menos tempo e dinheiro com surpresas.",
    visaoTitle: "Visão",
    visao:
      "Ser a referência em manutenção predial por assinatura, reconhecida por mostrar com números o impacto que entrega a cada cliente.",
    // Inativo no site enquanto MOSTRAR_VALORES = false. Também serve de guia de tom.
    valores: [
      { nome: "Transparência", texto: "Nada sem a sua aprovação." },
      { nome: "Causa", texto: "Tratamos a origem, não o sintoma." },
      { nome: "Prova", texto: "Todo mês, em números." },
      { nome: "Prevenção", texto: "Agir antes de quebrar." },
      { nome: "Segurança", texto: "Pessoas em primeiro lugar." },
      { nome: "Continuidade", texto: "Seu imóvel em dia. Todos os dias." },
    ],
    valoresTitle: "Valores",
  },

  // ── FAQ ───────────────────────────────────────────────────────────────────
  faqPagina: {
    h1: "Perguntas frequentes.",
    listaTitle: "Perguntas e respostas",
    lead: "Respostas curtas para as dúvidas mais comuns antes de agendar a visita técnica.",
  },
  faq: [
    {
      q: "Posso ver o diagnóstico antes de contratar?",
      a: "Sim. Você recebe o Relatório de Saúde do Imóvel e só depois decide.",
    },
    {
      q: "O check-up é um laudo?",
      a: "Não. É uma inspeção visual não invasiva. Quando o caso pede laudo ou especialista, isso aparece no relatório.",
    },
    {
      q: "Quem paga o material?",
      a: "O cliente. A CONTÍNUA fornece só miscelâneas, como fita isolante, bucha, parafuso e terminal.",
    },
    {
      q: "E se surgir um serviço fora do escopo do plano?",
      a: 'Combinamos antes, com escopo e preço, e só executamos com o seu "sim".',
    },
    {
      q: "E os problemas antigos do imóvel?",
      a: "Entram na Regularização Inicial, orçada à parte.",
    },
    {
      q: "Qual é o prazo de atendimento?",
      a: "É o prazo para iniciar o atendimento: P1 até 3 horas, P2 até 5 horas, P3 até 5 dias úteis e P4 até 10 dias úteis. A solução pode depender de peça, especialista, acesso ou autorização.",
    },
    {
      q: "Em quanto tempo recebo o relatório?",
      a: "Em até 5 dias depois da visita técnica.",
    },
    {
      q: "Vocês atendem só em Belo Horizonte?",
      a: "Os planos de manutenção são em Belo Horizonte e Grande BH. Obras, adequações e implantações atendemos em todo o estado de Minas Gerais. Conte onde fica o imóvel e confirmamos.",
    },
    {
      q: "Como abro um chamado?",
      a: "Pelo QR Code do imóvel, que abre o WhatsApp oficial com uma mensagem pronta. Em risco imediato, ligue 193 ou 192.",
    },
    { q: "Quem entra no meu imóvel?", a: "Equipe identificada, com registro de cada acesso." },
    { q: "Como funciona o cancelamento?", a: "As condições ficam definidas no contrato." },
  ],

  // ── Contato / formulário ──────────────────────────────────────────────────
  contato: {
    h1: "Fale conosco.",
    lead: "Conte o que você precisa e a nossa equipe retorna o contato. Se preferir, chame direto no WhatsApp.",
    form: {
      nome: "Nome",
      whatsapp: "WhatsApp",
      voceE: "Você é",
      opcoes: [
        { value: "sindico", label: "Síndico ou conselho" },
        { value: "administradora", label: "Administradora de condomínios" },
        { value: "empresa", label: "Empresa ou indústria" },
        { value: "outro", label: "Outro" },
      ],
      motivo: "Motivo do contato",
      motivos: [
        { value: "facilities", label: "Facilities (manutenção por assinatura)" },
        { value: "obras", label: "Obras, laudos e adequações" },
        { value: "projetos", label: "Projetos de engenharia" },
        { value: "outro", label: "Outro assunto" },
      ],
      email: "E-mail (opcional)",
      mensagem: "Mensagem (opcional)",
      consentimento:
        "Concordo com o uso dos meus dados para contato sobre o meu pedido, conforme a Política de Privacidade.",
      enviar: "Enviar mensagem e receber retorno",
      enviando: "Enviando…",
      obrigatorio: "Campo obrigatório",
      erros: {
        nome: "Informe seu nome.",
        whatsapp: "Informe um WhatsApp com DDD, ex.: (31) 99999-9999.",
        voceE: "Escolha uma opção.",
        motivo: "Escolha o motivo do contato.",
        email: "Informe um e-mail válido.",
        consentimento: "Para continuar, marque o consentimento.",
      },
    },
    indisponivel: "O envio do formulário será ativado em breve. Por enquanto, nada foi enviado.",
    falha:
      "Não foi possível enviar agora. Seus dados não foram perdidos: tente de novo em instantes ou fale com a gente pelo WhatsApp.",
    sucesso: {
      title: "Recebemos a sua mensagem. Vamos retornar pelo WhatsApp que você informou.",
      agoraTitle: "O que acontece agora",
      passos: [
        "Nossa equipe lê a sua mensagem.",
        "Entramos em contato pelo WhatsApp ou e-mail informado.",
        "Combinamos a visita técnica, se for o caso. Nada é executado sem a sua aprovação.",
      ],
    },
    laterais: { whatsapp: "WhatsApp", email: "E-mail" },
  },

  // ── Privacidade (texto-base LGPD) ─────────────────────────────────────────
  // [REVISAR COM JURÍDICO] antes de publicar.
  privacidade: {
    h1: "Política de Privacidade.",
    lead: "Como a CONTÍNUA trata dados pessoais, em linha com a Lei Geral de Proteção de Dados (LGPD).",
    secoes: [
      {
        title: "Quais dados coletamos",
        text: "Nome, WhatsApp, e-mail, tipo de cliente, motivo do contato e mensagem, informados pelo formulário do site, pelo Instagram Direct ou pelo WhatsApp. Durante o atendimento, também fotos, vídeos e descrições do imóvel enviados por você ou feitos pela equipe. Se você aceitar os cookies de análise, dados de navegação do site, coletados por uma ferramenta de análise.",
      },
      {
        title: "Para que usamos",
        text: "Para responder ao seu pedido, agendar e realizar o check-up, abrir e acompanhar chamados, emitir relatórios e propostas e cumprir obrigações legais.",
      },
      {
        title: "Base legal",
        text: "Consentimento (formulário do site, Instagram Direct, WhatsApp e cookies de análise), execução de contrato ou de procedimentos preliminares a ele (check-up e atendimento) e cumprimento de obrigação legal.",
      },
      {
        title: "Compartilhamento",
        text: "Não vendemos dados. Podemos compartilhá-los com fornecedores que nos ajudam a prestar o serviço (como o serviço que entrega as mensagens do formulário do site ao nosso e-mail, a ferramenta de análise do site, sistemas de atendimento e armazenamento), sob o dever de proteção, e com autoridades, quando a lei exigir.",
      },
      {
        title: "Por quanto tempo guardamos",
        text: "Pelo tempo necessário para a finalidade do tratamento ou para cumprir obrigações legais.",
      },
      {
        title: "Seus direitos",
        text: "Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade, eliminação e informações sobre compartilhamento, e revogar o consentimento a qualquer momento.",
      },
      {
        title: "Cookies",
        text: "Cookies essenciais mantêm o site funcionando. Cookies de análise só são carregados se você aceitar, e você pode recusar.",
      },
      {
        title: "Fale com o encarregado",
        text: "Para exercer seus direitos ou tirar dúvidas, escreva para",
      },
    ],
    encarregado: "administrativo@continuacorp.com.br",
    atualizacao: "Texto-base, sujeito a revisão jurídica antes da publicação.",
  },

  // ── CTA final (todas as páginas) ──────────────────────────────────────────
  ctaFinal: {
    title: "Veja o diagnóstico do seu imóvel antes de decidir.",
    text: "Um técnico especializado visita, avalia cada sistema com você e entrega o relatório em até 5 dias.",
    botao: "Agendar o meu check-up",
    message: "Olá! Vim pelo site da CONTÍNUA e quero agendar o check-up do meu imóvel.",
    escrever: "Prefere escrever? Envie uma mensagem",
  },

  // ── Interface ─────────────────────────────────────────────────────────────
  ui: {
    checkup: "Fale conosco",
    direct: "Fale conosco",
    contactInstagram: "Instagram",
    footerContact: "Contato",
    telefone: "WhatsApp (31) 98330-7272",
    email: "comercial@continuacorp.com.br",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    nav: "Navegação principal",
    footerNav: "Links do rodapé",
    home: "Início",
    back: "Voltar ao início",
    contactTitle: "Falar com a CONTÍNUA",
    contactPending: "O contato será disponibilizado em breve.",
    close: "Fechar",
    contactNumber: "WhatsApp",
    contactEmail: "E-mail",
    footerLinks: "EXPLORE",
    copyright: "CONTÍNUA · Seu imóvel em dia. Todos os dias.",
    whatsapp: "Falar no WhatsApp",
    skip: "Pular para o conteúdo",
    cookies: {
      texto: "Usamos cookies de análise para melhorar o site, só com o seu consentimento.",
      aceitar: "Aceitar",
      recusar: "Recusar",
      politica: "Política de Privacidade",
    },
    notFoundTitle: "Página não encontrada",
    notFoundText: "O endereço não existe ou mudou de lugar.",
    notFoundLink: "Voltar ao início",
    errorTitle: "Esta página não carregou",
    errorText: "Algo deu errado do nosso lado. Tente de novo ou volte ao início.",
    errorRetry: "Tentar de novo",
  },
  nav: [
    { label: "Como funciona", to: "/como-funciona" },
    {
      label: "Soluções",
      to: "/planos",
      sub: [
        { label: "Facilities", to: "/planos" },
        { label: "Obras e adequações", to: "/obras" },
        { label: "Projetos", to: "/projetos" },
      ],
    },
    { label: "Quem somos", to: "/quem-somos" },
    { label: "Perguntas", to: "/perguntas-frequentes" },
    { label: "Contato", to: "/contato" },
  ] as readonly NavItem[],
  footerLinks: [
    { label: "Como funciona", to: "/como-funciona" },
    { label: "Soluções", to: "/planos" },
    { label: "Obras e adequações", to: "/obras" },
    { label: "Projetos", to: "/projetos" },
    { label: "Quem somos", to: "/quem-somos" },
    { label: "Perguntas", to: "/perguntas-frequentes" },
    { label: "Contato", to: "/contato" },
    { label: "Privacidade", to: "/privacidade" },
  ] as const,
};

type RotaTo = FileRouteTypes["to"];
export type NavItem = {
  label: string;
  to: RotaTo;
  sub?: readonly { label: string; to: RotaTo }[];
};

export type PagePath = keyof typeof content.pages;

// ── Helpers ──────────────────────────────────────────────────────────────────
export const isPlaceholder = (value: string) => !value || value.includes("[");

/** Link do WhatsApp, ou null enquanto o número for placeholder (ação desativada). */
export function getWhatsappUrl(number = WHATSAPP_NUMERO, message?: string): string | null {
  if (number.includes("[")) return null;
  const digits = number.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(digits)) return null;
  return message
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${digits}`;
}

const instagramUser = (user: string) => {
  if (user.includes("[")) return null;
  const clean = user.replace(/^@/, "").trim();
  return /^[A-Za-z0-9._]{1,30}$/.test(clean) ? clean : null;
};

/** Perfil do Instagram, ou null enquanto o usuário for placeholder. */
export function getInstagramUrl(user = INSTAGRAM_USUARIO): string | null {
  const u = instagramUser(user);
  return u ? `https://instagram.com/${u}` : null;
}

/** Conversa direta (Direct) no Instagram, ou null enquanto o usuário for placeholder. */
export function getInstagramDmUrl(user = INSTAGRAM_USUARIO): string | null {
  const u = instagramUser(user);
  return u ? `https://ig.me/m/${u}` : null;
}

export function whatsappMessage(pageTitle?: string) {
  return pageTitle
    ? `Olá! Vim pelo site da CONTÍNUA (página ${pageTitle}) e quero saber mais.`
    : "Olá! Vim pelo site da CONTÍNUA e quero saber mais informações dos planos de manutenção.";
}

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/** URL canônica da página. A home leva barra final; o mesmo valor vale para canonical, og:url e sitemap. */
export const siteUrl = (path: string) =>
  isPlaceholder(DOMINIO) ? null : `${DOMINIO.replace(/\/$/, "")}${path}`;

const BREADCRUMB_NOMES: Record<string, string> = {
  "/condominios": "Condomínios",
  "/empresas": "Empresas",
  "/como-funciona": "Como funciona",
  "/check-up": "Check-up",
  "/planos": "Soluções",
  "/obras": "Obras e adequações",
  "/projetos": "Projetos",
  "/compromissos": "Compromissos",
  "/quem-somos": "Quem somos",
  "/perguntas-frequentes": "Perguntas frequentes",
  "/contato": "Contato",
  "/privacidade": "Privacidade",
};

/** BreadcrumbList das páginas internas: Início > Nome da página. */
export function breadcrumbJsonLd(path: string) {
  const home = siteUrl("/");
  const url = siteUrl(path);
  const nome = BREADCRUMB_NOMES[path];
  if (!home || !url || !nome) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: content.ui.home, item: home },
      { "@type": "ListItem", position: 2, name: nome, item: url },
    ],
  };
}

const OG_IMAGE_ALT = "CONTÍNUA: manutenção predial por assinatura";

export function pageHead(path: PagePath | "/", jsonLd: readonly object[] = []) {
  const page = path === "/" ? content.home : content.pages[path];
  const title = page.title;
  const url = siteUrl(path);
  const breadcrumb = path === "/" ? null : breadcrumbJsonLd(path);
  const dados = breadcrumb ? [...jsonLd, breadcrumb] : jsonLd;
  const imagem = `${DOMINIO.replace(/\/$/, "")}/og-image.png`;
  return {
    scripts: dados.map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
    meta: [
      { title },
      { name: "description", content: page.description },
      { property: "og:title", content: title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(url
        ? [
            { property: "og:image", content: imagem },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: OG_IMAGE_ALT },
            { name: "twitter:image", content: imagem },
            { name: "twitter:image:alt", content: OG_IMAGE_ALT },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: page.description },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

/** Home: Organization + LocalBusiness e WebSite. Sem endereço, avaliações, horário nem faixa de preço. */
export function organizationJsonLd() {
  const url = siteUrl("/");
  const base = DOMINIO.replace(/\/$/, "");
  const sameAs = REDES_SOCIAIS.map((r) => r.url);
  const organizacao = {
    "@type": ["Organization", "LocalBusiness"],
    ...(url ? { "@id": `${url}#organizacao` } : {}),
    name: "CONTÍNUA",
    alternateName: ["Continua", "Continua Corp", "ContinuaCorp"],
    slogan: content.slogan,
    description:
      "Manutenção predial por assinatura: check-up mensal, técnico especializado e relatório do imóvel.", // sem cidade nem área de atuação (regra dos dados estruturados)
    ...(url
      ? { url, logo: `${base}/favicon.png`, image: `${base}/og-image.png` }
      : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+${WHATSAPP_NUMERO}`,
      availableLanguage: "pt-BR",
    },
    sameAs,
  };
  const site = {
    "@type": "WebSite",
    name: "CONTÍNUA",
    alternateName: ["Continua Corp", "ContinuaCorp"],
    ...(url ? { url } : {}),
  };
  return { "@context": "https://schema.org", "@graph": [organizacao, site] };
}

export function faqJsonLd(items: readonly { q: string; a: string }[] = content.faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
