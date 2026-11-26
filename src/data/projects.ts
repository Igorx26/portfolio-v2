export type TechName =
  | "Next.js"
  | "React"
  | "Tailwind CSS"
  | "NestJS"
  | "TypeScript"
  | "PostgreSQL"
  | "Prisma"
  | "Gemini API"
  | "HTML"
  | "CSS"
  | "JavaScript";

export interface ProjectScreen {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  category: string;
  shortDescription: string;
  paragraphs: string[];
  highlights: string[];
  technologies: TechName[];
  githubUrl: string;
  liveUrl: string;
  displayUrl: string;
  logo?: string;
  cover: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  gallery?: ProjectScreen[];
}

export const projects: Project[] = [
  {
    slug: "helpdesk-com-ia",
    title: "Helpdesk com IA",
    year: "2026",
    category: "Full-Stack · IA Aplicada",
    shortDescription: "Sistema de Helpdesk de TI corporativo com triagem automática de chamados via Google Gemini API.",
    paragraphs: [
      "Sistema de Helpdesk de TI corporativo com triagem inteligente: o colaborador descreve o problema em linguagem natural e a IA do Google Gemini define automaticamente categoria, prioridade e risco de segurança.",
      "Conta com detecção de ameaças em tempo real (phishing, links suspeitos), controle de acesso por perfis (Admin, Técnico e Comum) em modelo invite-only, trilha de auditoria imutável e Rate Limiting contra abusos.",
      "Projetado atuando como arquiteto de software e product manager em fluxo de engenharia assistida por IA, com especificações estritas de domínio, segurança e banco relacional.",
    ],
    highlights: [
      "Classificação automática de categoria, prioridade e risco cibernético via Gemini API.",
      "Controle de acesso RBAC (Admin, Técnico e Comum) em arquitetura invite-only.",
      "Trilha de auditoria imutável de transições de status e proteção de borda com Rate Limiting.",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Gemini API"],
    githubUrl: "https://github.com/Igorx26/helpdesk-ia-triagem",
    liveUrl: "https://helpdesk-ia-triagem.vercel.app",
    displayUrl: "helpdesk-ia-triagem.vercel.app",
    logo: "/images/projects/helpdesk-com-ia/logo.svg",
    cover: {
      src: "/images/projects/helpdesk-com-ia/console-operacional.png",
      alt: "Console operacional do Helpdesk com IA exibindo a fila de chamados triados",
      width: 1468,
      height: 826,
    },
    gallery: [
      {
        src: "/images/projects/helpdesk-com-ia/console-operacional.png",
        alt: "Console operacional de suporte com alertas de segurança",
        caption: "Console operacional com fila de triagem e alertas de risco",
        width: 1468,
        height: 826,
      },
      {
        src: "/images/projects/helpdesk-com-ia/abertura-de-chamado.png",
        alt: "Formulário minimalista de abertura de chamado em linguagem natural",
        caption: "Abertura de chamado simplificada em linguagem natural",
        width: 1418,
        height: 797,
      },
      {
        src: "/images/projects/helpdesk-com-ia/gestao-de-usuarios.png",
        alt: "Painel de gestão de usuários invite-only com controle RBAC",
        caption: "Gestão de usuários (Invite-Only) com controle de perfis RBAC",
        width: 1417,
        height: 797,
      },
      {
        src: "/images/projects/helpdesk-com-ia/tela-de-login.png",
        alt: "Tela de autenticação corporativa do Helpdesk com IA",
        caption: "Autenticação corporativa com JWT",
        width: 1278,
        height: 719,
      },
    ],
  },
  {
    slug: "produtos-du-nego",
    title: "Produtos Du Nego",
    year: "2024",
    category: "Frontend · Catálogo Web",
    shortDescription: "Cardápio digital e vitrine de produtos com direcionamento rápido para atendimento via WhatsApp.",
    paragraphs: [
      "Site cardápio digital desenvolvido para a loja do meu pai, focado em apresentar o catálogo de produtos e preços com leitura simples e carregamento rápido no celular.",
      "O projeto foi atualizado e simplificado a pedido do cliente: o sistema de carrinho de compras foi removido para transformar a página em uma vitrine direta, reduzindo atrito e levando o cliente ao atendimento imediato pelo WhatsApp.",
    ],
    highlights: [
      "Interface direta e responsiva pensada para acesso rápido via celular.",
      "Catálogo organizado com foco em clareza de preços e horários de funcionamento.",
      "Fluxo enxuto com redirecionamento imediato para atendimento no WhatsApp.",
    ],
    technologies: ["HTML", "Tailwind CSS", "JavaScript"],
    githubUrl: "https://github.com/Igorx26/ProdutosDuNego",
    liveUrl: "https://produtosdunego.vercel.app",
    displayUrl: "produtosdunego.vercel.app",
    logo: "/images/projects/produtos-du-nego/logo.png",
    cover: {
      src: "/images/projects/produtos-du-nego/preview.png",
      alt: "Página inicial do cardápio digital Produtos Du Nego",
      width: 715,
      height: 446,
    },
  },
  {
    slug: "portfolio-v1",
    title: "Portfólio v1",
    year: "2024",
    category: "Frontend · Web Estática",
    shortDescription: "Primeira versão do meu portfólio pessoal construída do zero com HTML, CSS e JavaScript puros.",
    paragraphs: [
      "Primeira edição do meu site pessoal, construída inteiramente sem frameworks para consolidar fundamentos de HTML semântico, layout responsivo com CSS Grid/Flexbox e manipulação de DOM em JavaScript puro.",
      "Inclui alternância de tema claro e escuro com transição circular em clip-path, linha do tempo de formações e experiências e páginas dedicadas para cada projeto com folha de estilo compartilhada. Mantido no GitHub como marco da minha evolução em frontend.",
    ],
    highlights: [
      "Construído 100% em HTML, CSS e JavaScript puros, sem dependências de build.",
      "Alternância de tema claro/escuro com persistência em localStorage.",
      "Páginas dedicadas de projetos com CSS modular compartilhado e layout responsivo.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Igorx26/portfolio-v1",
    liveUrl: "https://igorms-old.vercel.app",
    displayUrl: "igorms.vercel.app",
    cover: {
      src: "/images/projects/portfolio-v1/home-light.png",
      alt: "Tela inicial do Portfólio v1 em modo claro",
      width: 1280,
      height: 720,
    },
    gallery: [
      {
        src: "/images/projects/portfolio-v1/home-light.png",
        alt: "Tela inicial do Portfólio v1 em modo claro",
        caption: "Seção inicial em modo claro",
        width: 1280,
        height: 720,
      },
      {
        src: "/images/projects/portfolio-v1/home-dark.png",
        alt: "Tela inicial do Portfólio v1 em modo escuro",
        caption: "Seção inicial em modo escuro",
        width: 1280,
        height: 720,
      },
      {
        src: "/images/projects/portfolio-v1/skills-light.png",
        alt: "Seção de habilidades do Portfólio v1",
        caption: "Seção de habilidades técnicas",
        width: 1280,
        height: 720,
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
