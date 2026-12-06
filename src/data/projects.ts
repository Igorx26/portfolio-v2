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
  | "JavaScript"
  | "Java"
  | "Spring Boot"
  | "SQL Server"
  | "Python"
  | "Vite";

export type ProjectDomain =
  | "Full-Stack"
  | "Back-end & APIs"
  | "Front-end"
  | "Desktop";

export interface ProjectScreen {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
}

export interface ProjectEndpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  summary: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  year: string;
  category: string;
  domain: ProjectDomain;
  featured?: boolean;
  shortDescription: string;
  paragraphs: string[];
  highlights: string[];
  technologies: TechName[];
  githubUrl: string;
  repoDisplay: string;
  liveUrl?: string;
  displayUrl?: string;
  logo?: string;
  cover?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    fit?: "cover" | "contain";
  };
  gallery?: ProjectScreen[];
  endpointsPreview?: ProjectEndpoint[];
}

export const projects: Project[] = [
  {
    slug: "helpdesk-com-ia",
    title: "Helpdesk com IA",
    year: "2026",
    category: "Full-Stack · IA Aplicada",
    domain: "Full-Stack",
    featured: true,
    shortDescription:
      "Sistema de Helpdesk de TI corporativo com triagem automática de chamados via Google Gemini API.",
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
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Gemini API",
    ],
    githubUrl: "https://github.com/Igorx26/helpdesk-ia-triagem",
    repoDisplay: "github.com/Igorx26/helpdesk-ia-triagem",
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
    slug: "tcc-produtos-du-nego",
    title: "Produtos Du Nego",
    subtitle: "E-commerce · TCC Técnico",
    year: "2026",
    category: "Full-Stack · TCC Técnico",
    domain: "Full-Stack",
    featured: true,
    shortDescription:
      "Plataforma completa de e-commerce e gestão administrativa em Java (Spring Boot), Next.js e SQL Server.",
    paragraphs: [
      "Sistema web Full-Stack desenvolvido em dupla como Trabalho de Conclusão de Curso (TCC) do Curso Técnico em Informática no IFS, concebido para informatizar tanto as vendas online quanto a retaguarda operacional de um comércio de produtos artesanais.",
      "Na visão do cliente, oferece vitrine categorizada, carrinho integrado, checkout com múltiplos endereços de entrega, formas de pagamento e histórico de pedidos. No painel administrativo, centraliza o controle de estoque, fornecedores, entradas de compras, ciclo completo de vendas e emissão de relatórios em PDF.",
      "A camada de segurança implementa autenticação stateless via JWT (Auth0 Java JWT), criptografia de senhas com BCrypt e autorização baseada em perfis (ROLE_ADMIN e ROLE_USER), com suporte a H2 em desenvolvimento e SQL Server em produção.",
    ],
    highlights: [
      "Arquitetura desacoplada com API REST em Java 21 / Spring Boot 3 e front-end em Next.js 15 (TypeScript + Tailwind CSS).",
      "Autenticação stateless com JWT, BCrypt e segregação de permissões entre loja pública e painel administrativo.",
      "Gestão operacional de compras, estoque, ciclo de pedidos e exportação de relatórios gerenciais em PDF.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "SQL Server",
    ],
    githubUrl: "https://github.com/Igorx26/TCC-curso-tecnico",
    repoDisplay: "github.com/Igorx26/TCC-curso-tecnico",
    logo: "/images/projects/tcc-produtos-du-nego/logo.png",
    cover: {
      src: "/images/projects/tcc-produtos-du-nego/mockup.png",
      alt: "Apresentação responsiva do e-commerce Produtos Du Nego em desktop, tablet e celular",
      width: 1518,
      height: 798,
      fit: "contain",
    },
    gallery: [
      {
        src: "/images/projects/tcc-produtos-du-nego/vitrine.png",
        alt: "Vitrine da loja virtual Produtos Du Nego com catálogo e barra de carrinho",
        caption: "Vitrine de produtos por categoria com acesso rápido ao carrinho",
        width: 1846,
        height: 918,
      },
      {
        src: "/images/projects/tcc-produtos-du-nego/carrinho.png",
        alt: "Modal de carrinho de compras e finalização de pedido do Produtos Du Nego",
        caption: "Fluxo de revisão de itens, cálculo de total e checkout do pedido",
        width: 1846,
        height: 918,
      },
      {
        src: "/images/projects/tcc-produtos-du-nego/mockup.png",
        alt: "Layout responsivo em múltiplos dispositivos",
        caption: "Adaptação responsiva da loja para desktop, tablet e smartphone",
        width: 1518,
        height: 798,
        fit: "contain",
      },
    ],
  },
  {
    slug: "produtos-du-nego",
    title: "Produtos Du Nego",
    subtitle: "Vitrine",
    year: "2024",
    category: "Front-end · Catálogo em Produção",
    domain: "Front-end",
    featured: true,
    shortDescription:
      "Cardápio digital e vitrine de produtos em produção com direcionamento rápido para atendimento via WhatsApp.",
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
    repoDisplay: "github.com/Igorx26/ProdutosDuNego",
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
    slug: "questlab-backend",
    title: "QuestLab API",
    year: "2026",
    category: "Back-end · API Analítica",
    domain: "Back-end & APIs",
    shortDescription:
      "API RESTful em Java 21 e Spring Boot 3 para banco de questões de concursos públicos e indicadores de desempenho.",
    paragraphs: [
      "Back-end estruturado em arquitetura em camadas para gerenciar o ecossistema completo de preparação para concursos públicos: instituições, bancas examinadoras, concursos, cargos, provas, disciplinas, assuntos, questões, alternativas e histórico de respostas dos alunos.",
      "Além das operações CRUD padronizadas para 11 entidades de domínio, implementa endpoints analíticos com Projections otimizadas no Spring Data JPA para cálculo de aproveitamento individual, evolução paginada por assunto, crescimento mensal de participação e auditoria de questões anuladas.",
      "Possui validação de permissões por perfil via cabeçalhos HTTP (ADMIN, PROFESSOR e ALUNO), Bean Validation para CPF/CNPJ e datas, documentação interativa via Swagger/OpenAPI e perfis para H2 Database (desenvolvimento) e Microsoft SQL Server (produção).",
    ],
    highlights: [
      "Consultas agregadas com Projections do Spring Data JPA para relatórios executivos e evolução de alunos.",
      "Controle de acesso por perfil (ADMIN, PROFESSOR e ALUNO) e tratamento global de exceções (@ControllerAdvice).",
      "Suporte a múltiplos ambientes com carga inicial em H2 e configuração produtiva em SQL Server.",
    ],
    technologies: ["Java", "Spring Boot", "SQL Server"],
    githubUrl: "https://github.com/Igorx26/questlab-backend",
    repoDisplay: "github.com/Igorx26/questlab-backend",
    endpointsPreview: [
      {
        method: "GET",
        path: "/api/usuario/indicadores",
        summary: "Dashboard executivo com métricas globais de usuários e banco de questões",
      },
      {
        method: "GET",
        path: "/api/usuario/desempenho/{idUsuarioAlvo}",
        summary: "Total de respostas, acertos, erros e taxa de aproveitamento por período",
      },
      {
        method: "GET",
        path: "/api/usuario/evolucao",
        summary: "Relatório paginado de desempenho do aluno por disciplina e assunto",
      },
      {
        method: "GET",
        path: "/api/disciplina/desempenho",
        summary: "Média de acertos, tentativas e questões anuladas por disciplina",
      },
      {
        method: "GET",
        path: "/api/questao/questoes-anuladas",
        summary: "Listagem paginada de questões anuladas com justificativa do professor",
      },
      {
        method: "POST",
        path: "/api/usuario-resposta",
        summary: "Registro de resolução de questão vinculando usuário e alternativa",
      },
    ],
  },
  {
    slug: "api-gestao-academica",
    title: "API de Gestão Acadêmica",
    year: "2026",
    category: "Back-end · REST API",
    domain: "Back-end & APIs",
    shortDescription:
      "API modular em NestJS, Prisma e PostgreSQL para gestão universitária com chaves compostas e validações fail-fast.",
    paragraphs: [
      "API RESTful desenvolvida como requisito da disciplina de Programação III do curso de Tecnologia em Análise e Desenvolvimento de Sistemas (ADS) no Instituto Federal de Sergipe (IFS).",
      "Abrange 10 módulos de domínio universitário (instituições, tipos de curso, cursos, tipos de disciplina, disciplinas, títulos, professores, alunos, matrículas em 'cursa' e alocações docentes em 'leciona'), incluindo rotas REST para tabelas associativas com chaves primárias compostas.",
      "Adota validações estritas nos DTOs com class-validator (incluindo decorator customizado @Age para idade mínima), consultas relacionais diferenciadas entre listagens gerais (findAll) e buscas detalhadas (findOne), tratamento padronizado de conflitos (409) e suíte de testes automatizados com Vitest.",
    ],
    highlights: [
      "Modelagem relacional completa no Prisma ORM + PostgreSQL com suporte a chaves primárias compostas.",
      "Validação fail-fast nos DTOs com class-validator e decorator customizado de idade mínima (@Age).",
      "Consultas otimizadas entre listagem e detalhe, padronização HTTP (400/404/409) e testes com Vitest.",
    ],
    technologies: ["NestJS", "TypeScript", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/Igorx26/api-nest",
    repoDisplay: "github.com/Igorx26/api-nest",
    endpointsPreview: [
      {
        method: "GET",
        path: "/instituicao · /curso · /disciplina",
        summary: "Listagem otimizada e consulta expandida das estruturas curriculares",
      },
      {
        method: "POST",
        path: "/professor · /aluno",
        summary: "Cadastro com validação fail-fast de payload e checagem de idade mínima (@Age)",
      },
      {
        method: "GET",
        path: "/cursa/:id_aluno/:id_disciplina/:in_ano/:in_semestre",
        summary: "Consulta de matrícula acadêmica por chave primária composta",
      },
      {
        method: "PATCH",
        path: "/cursa/:id_aluno/:id_disciplina/:in_ano/:in_semestre",
        summary: "Atualização de notas, faltas e situação de aprovação na matrícula",
      },
      {
        method: "POST",
        path: "/leciona",
        summary: "Alocação de vínculo entre professor e disciplina com prevenção de duplicidade (409)",
      },
    ],
  },
  {
    slug: "cadastro-produtos-python",
    title: "Gestão de Estoque Desktop",
    year: "2026",
    category: "Desktop · Python GUI",
    domain: "Desktop",
    shortDescription:
      "Aplicação desktop leve em Python e Tkinter com persistência local em JSON e indicadores financeiros de estoque.",
    paragraphs: [
      "Aplicação gráfica desktop desenvolvida inteiramente em Python com a biblioteca nativa Tkinter como atividade prática do curso de Análise e Desenvolvimento de Sistemas (IFS), focada em construção de interfaces desktop e manipulação estruturada de arquivos.",
      "Implementa o fluxo de cadastro validado de mercadorias com persistência automática em arquivo local (produtos.json), consulta de relatórios simplificados e um painel consolidado que calcula em tempo real o total de itens, volume de peças e valor financeiro acumulado em estoque.",
    ],
    highlights: [
      "Interface gráfica construída 100% com biblioteca nativa Tkinter, sem dependências externas.",
      "Persistência automática em JSON com validação de entradas numéricas e campos obrigatórios.",
      "Dashboard em tempo real com cálculo consolidado de peças e valor financeiro do estoque.",
    ],
    technologies: ["Python"],
    githubUrl: "https://github.com/Igorx26/cadastro-produtos-python",
    repoDisplay: "github.com/Igorx26/cadastro-produtos-python",
    cover: {
      src: "/images/projects/cadastro-produtos-python/dashboard.png",
      alt: "Tela de relatório completo e dashboard financeiro do sistema em Python",
      width: 849,
      height: 596,
      fit: "contain",
    },
    gallery: [
      {
        src: "/images/projects/cadastro-produtos-python/dashboard.png",
        alt: "Painel de relatório completo com métricas totais do estoque",
        caption: "Relatório completo com métricas consolidadas e inspeção de item",
        width: 849,
        height: 596,
        fit: "contain",
      },
      {
        src: "/images/projects/cadastro-produtos-python/cadastro.png",
        alt: "Formulário de cadastro de produtos em Tkinter",
        caption: "Tela de cadastro de produtos com validação de campos",
        width: 848,
        height: 596,
        fit: "contain",
      },
      {
        src: "/images/projects/cadastro-produtos-python/relatorio-simples.png",
        alt: "Aba de relatório simplificado de estoque",
        caption: "Listagem rápida em aba de relatório simplificado",
        width: 848,
        height: 597,
        fit: "contain",
      },
    ],
  },
  {
    slug: "ingressos",
    title: "Vendas de Ingressos Online",
    year: "2025",
    category: "Full-Stack · Eventos & QR Code",
    domain: "Full-Stack",
    shortDescription:
      "Sistema Full-Stack de eventos e venda de ingressos com geração de QR Code em Java (Spring Boot) e JavaScript modular.",
    paragraphs: [
      "Aplicação Full-Stack desenvolvida na disciplina de Programação III do Curso Técnico em Informática no IFS, integrando uma API RESTful em Java 21 com Spring Boot 3 a um front-end construído em HTML5, CSS3 e JavaScript ES Modules puro.",
      "No back-end, gerencia eventos, lotes, tipos de ingresso, clientes e usuários com validações declarativas (@CPF, @Email, @FutureOrPresent), controle transacional de saldo por lote e geração dinâmica de QR Code PNG em Base64 utilizando Google ZXing no ato da emissão.",
      "No front-end, organiza o consumo HTTP e a manipulação de DOM em módulos independentes (fetch, render e utils), entregando vitrine pública, seleção de lotes, checkout, visualização do ingresso com QR Code e painel administrativo com ordenação de tabelas.",
    ],
    highlights: [
      "Emissão de ingressos com validação de estoque do lote e geração de QR Code em Base64 via Google ZXing.",
      "API em camadas com tratamento global de exceções (@ControllerAdvice), Swagger UI e banco H2 / SQL Server.",
      "Front-end em JavaScript ES Modules puro com painel administrativo, máscaras de CPF/celular e ordenação de tabelas.",
    ],
    technologies: ["Java", "Spring Boot", "JavaScript", "HTML", "CSS"],
    githubUrl: "https://github.com/Igorx26/ingressos",
    repoDisplay: "github.com/Igorx26/ingressos",
    endpointsPreview: [
      {
        method: "GET",
        path: "/api/evento/obtertodos",
        summary: "Lista eventos disponíveis com datas, horários e localização para a vitrine",
      },
      {
        method: "GET",
        path: "/api/lote/obtertodosporevento/{id}",
        summary: "Retorna os lotes ativos, preços base e saldo de ingressos de um evento",
      },
      {
        method: "POST",
        path: "/api/cliente/cadastrar",
        summary: "Cadastro de cliente com validação de CPF, e-mail e data de nascimento",
      },
      {
        method: "POST",
        path: "/api/ingresso/cadastrar",
        summary: "Valida disponibilidade do lote, incrementa vendas e gera QR Code PNG em Base64",
      },
      {
        method: "GET",
        path: "/api/ingresso/obterporid/{id}",
        summary: "Recupera dados do ingresso emitido e imagem Base64 do QR Code",
      },
    ],
  },
  {
    slug: "explorando-o-brasil",
    title: "Explorando o Brasil",
    year: "2025",
    category: "Front-end · Portal Responsivo",
    domain: "Front-end",
    shortDescription:
      "Site responsivo apresentando destinos e aspectos culturais das cinco regiões brasileiras com HTML, Tailwind CSS e JS.",
    paragraphs: [
      "Projeto desenvolvido na disciplina de Construção de Sites II do Curso Técnico em Informática no IFS, com o objetivo de apresentar a diversidade turística e cultural das cinco regiões do Brasil em uma navegação clara e responsiva.",
      "Combina estruturação semântica em HTML5 e estilização utilitária com Tailwind CSS a scripts em JavaScript puro para controle de menu mobile retrátil, destaque dinâmico de rota ativa e validação de formulário na página de contato.",
    ],
    highlights: [
      "Layout responsivo adaptado para desktop, tablet e smartphones com Tailwind CSS.",
      "Páginas dedicadas para cada uma das cinco regiões brasileiras com identidade visual consistente.",
      "Menu mobile interativo e validação de campos obrigatórios no formulário de contato em JavaScript puro.",
    ],
    technologies: ["HTML", "Tailwind CSS", "JavaScript", "CSS"],
    githubUrl: "https://github.com/Igorx26/ExplorandoOBrasil",
    repoDisplay: "github.com/Igorx26/ExplorandoOBrasil",
    cover: {
      src: "/images/projects/explorando-o-brasil/home.jpg",
      alt: "Página inicial do portal Explorando o Brasil com cards das cinco regiões",
      width: 1352,
      height: 803,
    },
    gallery: [
      {
        src: "/images/projects/explorando-o-brasil/home.jpg",
        alt: "Página inicial apresentando as cinco regiões brasileiras",
        caption: "Página inicial com navegação para as cinco regiões do país",
        width: 1352,
        height: 803,
      },
      {
        src: "/images/projects/explorando-o-brasil/regiao-sul.jpg",
        alt: "Página dedicada à Região Sul",
        caption: "Exemplo de página regional dedicada (Região Sul)",
        width: 1381,
        height: 812,
      },
      {
        src: "/images/projects/explorando-o-brasil/menu-mobile.jpg",
        alt: "Visualização responsiva com menu mobile aberto",
        caption: "Adaptação mobile com menu de navegação retrátil",
        width: 373,
        height: 509,
        fit: "contain",
      },
    ],
  },
  {
    slug: "portfolio-v1",
    title: "Portfólio v1",
    year: "2024",
    category: "Front-end · Web Estática",
    domain: "Front-end",
    shortDescription:
      "Primeira versão do meu portfólio pessoal construída do zero com HTML, CSS e JavaScript puros.",
    paragraphs: [
      "Primeira edição do meu site pessoal, construída inteiramente sem frameworks para consolidar fundamentos de HTML semântico, layout responsivo com CSS Grid/Flexbox e manipulação de DOM em JavaScript puro.",
      "Inclui alternância de tema claro e escuro com transição circular em clip-path, linha do tempo de formações e experiências e páginas dedicadas para cada projeto com folha de estilo compartilhada. Mantido no ar como registro da minha evolução em front-end.",
    ],
    highlights: [
      "Construído 100% em HTML, CSS e JavaScript puros, sem dependências de build.",
      "Alternância de tema claro/escuro com persistência em localStorage.",
      "Páginas dedicadas de projetos com CSS modular compartilhado e layout responsivo.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Igorx26/portfolio-v1",
    repoDisplay: "github.com/Igorx26/portfolio-v1",
    liveUrl: "https://igorms-old.vercel.app",
    displayUrl: "igorms.vercel.app",
    cover: {
      src: "/images/projects/portfolio-v1/home-light.png",
      alt: "Tela inicial do Portfólio v1 em modo claro",
      width: 1846,
      height: 920,
    },
    gallery: [
      {
        src: "/images/projects/portfolio-v1/home-light.png",
        alt: "Tela inicial do Portfólio v1 em modo claro",
        caption: "Seção inicial em modo claro",
        width: 1846,
        height: 920,
      },
      {
        src: "/images/projects/portfolio-v1/home-dark.png",
        alt: "Tela inicial do Portfólio v1 em modo escuro",
        caption: "Seção inicial em modo escuro",
        width: 1846,
        height: 919,
      },
      {
        src: "/images/projects/portfolio-v1/skills-light.png",
        alt: "Seção de habilidades do Portfólio v1",
        caption: "Seção de habilidades técnicas",
        width: 1846,
        height: 920,
      },
    ],
  },
  {
    slug: "react-todo",
    title: "Lista de Tarefas (React To-Do)",
    year: "2024",
    category: "Front-end · Estudo em React",
    domain: "Front-end",
    shortDescription:
      "Primeiro projeto prático com React e Vite, com busca em tempo real, ordenação e gestão dinâmica de categorias.",
    paragraphs: [
      "Aplicação interativa de gerenciamento de tarefas desenvolvida em outubro de 2024 como marco inicial de estudos práticos com React 18 e Vite, exercitando componentização, elevação de estado (lifting state up) e fluxo unidirecional via props.",
      "Além das operações essenciais de criação, conclusão e exclusão, inclui um módulo autoral de gerenciamento dinâmico de categorias personalizadas com validação contra duplicidade, combinado a pesquisa instantânea, filtro por status e ordenação alfabética A–Z / Z–A.",
    ],
    highlights: [
      "Gerenciamento dinâmico de categorias personalizadas com bloqueio de duplicidade e proteção da última categoria.",
      "Filtragem combinada em tempo real por texto, status (completas/incompletas) e ordem alfabética.",
      "Arquitetura enxuta dividida em cinco componentes funcionais utilizando React Hooks (useState).",
    ],
    technologies: ["React", "Vite", "JavaScript", "CSS"],
    githubUrl: "https://github.com/Igorx26/React-ToDo",
    repoDisplay: "github.com/Igorx26/React-ToDo",
    cover: {
      src: "/images/projects/react-todo/home.png",
      alt: "Tela principal da Lista de Tarefas em React exibindo filtros e tarefas",
      width: 909,
      height: 909,
      fit: "contain",
    },
    gallery: [
      {
        src: "/images/projects/react-todo/home.png",
        alt: "Tela principal com criação de tarefa, busca e filtros de status e ordem",
        caption: "Interface principal com busca instantânea, filtro de status e ordenação",
        width: 909,
        height: 909,
        fit: "contain",
      },
      {
        src: "/images/projects/react-todo/categorias.png",
        alt: "Painel de gerenciamento dinâmico de categorias",
        caption: "Modo dedicado para criação e remoção dinâmica de categorias",
        width: 907,
        height: 907,
        fit: "contain",
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const archiveProjects = projects.filter((project) => !project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
