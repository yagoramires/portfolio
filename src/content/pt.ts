import type { Content } from './types';

export const pt: Content = {
  meta: {
    title: 'Yago Ramires — Desenvolvedor Frontend',
    description:
      'Desenvolvedor frontend desde 2021, especializado em React, Next.js e TypeScript. Plataformas em produção para universidades, redes públicas de ensino e saúde.',
  },
  nav: {
    skipToContent: 'Pular para o conteúdo',
    otherLocale: 'en',
    otherLocaleLabel: 'EN',
    otherLocaleAria: 'Ver esta página em inglês',
    brandAria: 'Voltar ao topo',
  },
  hero: {
    eyebrow: 'Desenvolvedor Frontend · Rio de Janeiro · Remoto',
    nameTop: 'Yago',
    nameBottom: 'Ramires',
    lead: 'Desde 2021 transformando produto em interface. Hoje, na Radhark Tech, construo e sustento plataformas em produção para a PUCPR e para redes públicas de ensino, em React, Next.js e TypeScript.',
  },
  perfil: {
    label: 'Perfil',
    heading: 'Trabalho em software que já tem gente usando',
    body: 'Meu dia se divide entre entregar funcionalidade nova, sustentar o que já está no ar e deixar o código melhor do que encontrei. Produto em produção não perdoa atalho, e é exatamente aí que eu gosto de estar.',
    pillars: [
      {
        title: 'Produto em produção',
        text: 'Funcionalidade nova em React 19, Next.js e Vite com SSR: TanStack Router e Query nos dados, React Hook Form e Zod nos formulários.',
      },
      {
        title: 'Sustentação e refatoração',
        text: 'Correção de bug e refatoração em base existente sem travar a entrega do time — foi assim que ajudei a subir a capacidade em cerca de 30%.',
      },
      {
        title: 'Teste automatizado',
        text: 'Vitest e Testing Library na unidade, Playwright no fluxo ponta a ponta, cobrindo o caminho que o usuário realmente percorre.',
      },
    ],
    stats: [
      { value: '{years}', unit: 'anos', label: 'construindo para a web, desde 2021' },
      { value: '930+', unit: 'PRs', label: 'mergeados em web, mobile e design system' },
      { value: '4', unit: 'plataformas', label: 'em produção, com gente usando' },
      { value: '+30%', label: 'na capacidade de entrega do time' },
    ],
  },
  experiencia: {
    label: 'Experiência',
    heading: 'Onde eu estive',
    items: [
      {
        role: 'Frontend Software Engineer',
        company: 'Radhark Tech',
        period: 'Fev 2024 — atual',
        mode: 'Remoto',
        stack: 'React · Next.js · TypeScript · Vite · TanStack · React Native · Storybook',
        bullets: [
          'Carreira Médica (PUCPR): mais de 750 PRs mergeados em React 19 + Vite com SSR — LMS e player de cursos, trilhas, checkout, ofertas e paywall, eventos e certificados.',
          'Autenticação com Azure AD B2C, roteamento por perfil e multi-tenant por nicho; componentes do Design System Lino em React Aria e Storybook; app mobile em React Native (Expo).',
          'Avaliação de fluência leitora (Fluência Paraná, Flui/FTD e Seduc-PI): mais de 125 PRs em Next.js, com criação e aplicação de provas, resultados, permissões por perfil, i18n e tema por cliente.',
          'Ajudei a aumentar a capacidade de entrega do time em cerca de 30%, com testes em Vitest e Testing Library e code review.',
        ],
      },
      {
        role: 'Frontend Developer',
        company: 'Freelancer',
        period: 'Jan 2022 — Fev 2024',
        mode: 'Remoto',
        stack: 'React · Redux · React Hook Form · Tailwind CSS · Firebase',
        bullets: [
          'Plataforma EAD com newsletter: conteúdo VIP, cursos gratuitos e premium, downloads, avaliações e enquetes, e um painel administrativo com estatísticas por turma.',
          'Sites e interfaces para clientes, com foco em SEO e integração com APIs REST.',
        ],
      },
      {
        role: 'Desenvolvedor · Automação de processos',
        company: 'D2B Representações',
        period: 'Fev 2021 — atual',
        mode: 'Remoto, em paralelo',
        stack: 'React · TypeScript · Node.js · Fastify · Electron · Playwright',
        bullets: [
          'Criei e mantenho o Faturamento D2B, app web e desktop (Electron) que automatiza o faturamento de 5 indústrias: importa os XMLs de NF-e, confere a planilha de pedidos e fatura cada nota no sistema de vendas.',
          'Substituiu um processo feito nota a nota e eliminou horas de trabalho manual por mês. Interface em React e shadcn/ui, API em Fastify, mais de 500 commits.',
        ],
      },
    ],
  },
  servicos: {
    label: 'O que eu faço',
    intro: 'Do primeiro componente ao último teste.',
    skip: 'Pular para a próxima seção',
  },
  processo: {
    heading: 'Do primeiro briefing\naté muito depois do lançamento',
    items: [
      { title: 'Entender', text: 'O que as pessoas precisam e o que é estar pronto.' },
      { title: 'Desenhar', text: 'Telas e componentes no Figma antes do código.' },
      { title: 'Arquitetar', text: 'Dados, estado e APIs mapeados primeiro.' },
      { title: 'Construir', text: 'React, Next.js e TypeScript, em PRs pequenos e revisados.' },
      { title: 'Testar', text: 'Vitest, Testing Library e Playwright nos caminhos que as pessoas usam.' },
      { title: 'Manter', text: 'Quando algo quebra, eu conserto. Depois sigo melhorando.' },
    ],
  },
  trabalhos: {
    label: 'Trabalhos',
    heading: 'Onde eu coloquei a mão',
    visit: 'Ver',
    visitAria: 'Abrir {project}',
    items: {
      carreira: {
        meta: 'PUCPR · Feito na Radhark Tech',
        description: 'Educação continuada da PUCPR para médicos: cursos, trilhas, eventos, certificados e assinatura, na web e no app.',
      },
      tasafe: {
        meta: 'Healthtech · Feito na Radhark Tech',
        description: 'Cotação de plano de saúde online: a pessoa diz para quem é o plano e recebe o valor em minutos.',
      },
      aira: {
        meta: 'Fluência Paraná · Feito na Radhark Tech',
        description: 'Avaliação de fluência leitora com IA, sobre a base open source do Google Cloud: o aluno lê em voz alta e a plataforma aponta as lacunas de leitura.',
      },
      flui: {
        meta: 'FTD Educação · Feito na Radhark Tech',
        description: 'Diagnóstico de fluência leitora por IA para a FTD: o aplicador grava a leitura de cada estudante e recebe relatórios e guias de recomposição.',
      },
      'rad-poker': {
        meta: 'Web · Projeto próprio',
        description: 'Scrum poker para estimativa em time remoto: sala, votação e revelação sincronizada.',
      },
      yield: {
        meta: 'macOS e Windows · Projeto próprio',
        description: 'Finanças pessoais locais: gastos, assinaturas, carteira e IR da bolsa, com Open Finance só leitura.',
      },
      pump: {
        meta: 'PWA · Projeto próprio',
        description: 'Treino e dieta no celular. Sem conta, e os dados nunca saem do aparelho.',
      },
    },
  },
  lema: {
    label: 'Meu lema',
    line1: 'Produção',
    line2: 'não',
    accent: 'perdoa.',
    hint: 'Passe o mouse para ler a versão sincera',
    honest: 'Teste perdoa muito.',
  },
  fora: {
    label: 'Fora do expediente',
    aside: 'Música e jogos',
    heading: 'Depois do expediente',
    musicLabel: 'No repeat',
    openSpotify: 'Abrir no Spotify',
    gamesLabel: 'Jogando',
    now: 'Agora',
    next: 'Próximo',
    // preencha para a seção aparecer
    spotifyEmbed: null,
    games: [],
  },
  stack: {
    label: 'Stack',
    heading: 'Com o que eu trabalho',
    groups: [
      { title: 'Linguagens', items: ['TypeScript', 'JavaScript (ES6+)'] },
      { title: 'Frameworks', items: ['React', 'Next.js', 'Vite', 'React Native (Expo)'] },
      { title: 'Interface', items: ['Tailwind CSS', 'shadcn/ui', 'Radix UI', 'React Aria', 'Storybook', 'styled-components', 'Material UI'] },
      {
        title: 'Estado e dados',
        items: ['TanStack Query', 'TanStack Router', 'React Hook Form', 'Zod', 'Redux', 'Zustand', 'APIs REST', 'Firebase', 'Supabase'],
      },
      { title: 'Testes', items: ['Vitest', 'Testing Library', 'Playwright', 'Jest'] },
      { title: 'Ferramentas', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'CI/CD', 'Figma', 'Sentry', 'Claude Code'] },
    ],
  },
  contato: {
    label: 'Contato',
    heading: 'Vamos conversar',
    lead: 'Busco vaga remota de frontend pleno ou sênior. Respondo rápido no e-mail e no LinkedIn.',
    resume: 'Baixar currículo em PDF',
    links: [
      { label: 'E-mail', value: 'yago.ramiresx@gmail.com', href: 'mailto:yago.ramiresx@gmail.com' },
      { label: 'LinkedIn', value: '/in/yagoramires', href: 'https://www.linkedin.com/in/yagoramires/' },
      { label: 'GitHub', value: '@yagoramires', href: 'https://github.com/yagoramires' },
      { label: 'WhatsApp', value: '(21) 96971-1937', href: 'https://wa.me/5521969711937' },
    ],
  },
  ui: {
    available: 'Aberto a vagas remotas',
    menu: 'Menu',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar',
    menuLabel: 'Menu do site',
    marquee: 'Desenvolvedor Frontend',
    dockLabel: 'Idioma e currículo',
    dockCv: 'CV',
    ctaPrimary: 'Vamos conversar',
    ctaSecondary: 'Ver os trabalhos',
    asides: {
      perfil: 'Rio de Janeiro, trabalhando remoto',
      servicos: 'No dia a dia',
      trabalhos: 'Em time e por conta própria',
      experiencia: 'Desde 2021',
      contato: 'Rio de Janeiro, BRT (UTC−3)',
    },
    yearN: '{n}º ano',
    yearsIn: '{n} anos de estrada',
    now: 'Agora',
    history: 'Histórico',
    version: 'Versão',
    localTime: 'Hora local',
    elsewhere: 'Em outros lugares',
  },
  footer: 'Yago Ramires · 2026 · feito em Next.js, TypeScript e Tailwind CSS',
};
