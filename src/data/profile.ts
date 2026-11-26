export interface SkillItem {
  id: string;
  title: string;
  category: "Dados & BI" | "Desenvolvimento" | "Infraestrutura";
  description: string;
  icon: "bar-chart" | "database" | "code" | "server" | "cpu" | "monitor";
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  current?: boolean;
  highlights?: string[];
}

export interface EducationItem {
  status: string;
  institution: string;
  course: string;
  kind: "graduacao" | "tecnico" | "curso";
}

export const profile = {
  name: "Igor Martins Silva",
  shortName: "IMS",
  role: "Programador Júnior · Analista de Dados · Full-Stack",
  location: "Aracaju, SE",
  availability: "Programador Júnior na M3 DATACODE",
  heroHeadline: "Construo software eficiente e soluções orientadas a dados.",
  heroSummary:
    "Profissional de tecnologia focado em desenvolvimento de software Full-Stack e análise de dados (Power BI e SQL Server), transformando regras de negócio em sistemas limpos e confiáveis.",
  aboutParagraphs: [
    "Tenho 32 anos e moro em Aracaju/SE. Construí uma base sólida em suporte computacional e infraestrutura antes de migrar para o desenvolvimento de software, atuando hoje como Programador Júnior com foco em Business Intelligence e engenharia de dados.",
    "Estou cursando o 5º período de Análise e Desenvolvimento de Sistemas no IFS, com formação técnica em Informática (IFS) e Automação Industrial (IFES).",
    "Busco continuamente aplicar e expandir meus conhecimentos em desenvolvimento Full-Stack (TypeScript, Node.js, Next.js, Java) e análise de dados (Power BI e SQL Server) para entregar soluções práticas e de impacto real.",
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/igorms12",
    github: "https://github.com/Igorx26",
    whatsapp: "https://wa.me/5527995167790",
    email: "mailto:igor12-04@hotmail.com",
    emailAddress: "igor12-04@hotmail.com",
    cv: "/curriculo-igor-martins-silva.pdf",
  },
} as const;

export const skills: SkillItem[] = [
  {
    id: "power-bi",
    title: "Power BI & DAX",
    category: "Dados & BI",
    description:
      "Criação de dashboards executivos, modelagem no Power Query e métricas avançadas em DAX para apoio à decisão.",
    icon: "bar-chart",
  },
  {
    id: "sql-server",
    title: "SQL Server",
    category: "Dados & BI",
    description:
      "Consultas complexas, procedures, views, extração e estruturação performática de bases de dados relacionais.",
    icon: "database",
  },
  {
    id: "js-ts",
    title: "JS & TypeScript",
    category: "Desenvolvimento",
    description:
      "Desenvolvimento web moderno focado em interfaces claras, responsivas e tipagem estática segura ponta a ponta.",
    icon: "code",
  },
  {
    id: "nodejs",
    title: "Ecossistema Node.js",
    category: "Desenvolvimento",
    description:
      "Construção de aplicações back-end robustas com NestJS, Prisma e APIs RESTful para integração de sistemas.",
    icon: "server",
  },
  {
    id: "java-spring",
    title: "Java (Spring Boot)",
    category: "Desenvolvimento",
    description:
      "Desenvolvimento de aplicações Full-Stack escaláveis com regras de negócio estruturadas e boa manutenibilidade.",
    icon: "cpu",
  },
  {
    id: "infra",
    title: "Infraestrutura de TI",
    category: "Infraestrutura",
    description:
      "Sólida vivência em suporte computacional, redes, manutenção de hardware e diagnóstico rápido de incidentes.",
    icon: "monitor",
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "2025 — Atual",
    company: "M3 DATACODE",
    role: "Programador Júnior",
    current: true,
    highlights: [
      "Atuação focada em Business Intelligence e engenharia de dados.",
      "Desenvolvimento de rotinas e consultas avançadas no SQL Server para extração e modelagem de dados.",
      "Criação e manutenção de dashboards no Power BI, aplicando tratamento de dados (Power Query) e DAX.",
    ],
  },
  {
    period: "2025",
    company: "Inove System",
    role: "Estagiário de Suporte de Informática",
  },
  {
    period: "2021 — 2023",
    company: "Interativo Colégio",
    role: "Analista de Suporte Computacional",
  },
  {
    period: "2020 — 2021",
    company: "Águia Fibra",
    role: "TI / Responsável Técnico / Técnico Instalador",
  },
];

export const education: EducationItem[] = [
  {
    status: "5º período (Em andamento)",
    institution: "IFS — Instituto Federal de Sergipe",
    course: "Tecnologia em Análise e Desenvolvimento de Sistemas (Noturno)",
    kind: "graduacao",
  },
  {
    status: "Concluído",
    institution: "IFS — Instituto Federal de Sergipe",
    course: "Técnico em Informática",
    kind: "tecnico",
  },
  {
    status: "Concluído",
    institution: "IFES — Instituto Federal do Espírito Santo",
    course: "Técnico em Automação Industrial",
    kind: "tecnico",
  },
  {
    status: "2024",
    institution: "Udemy",
    course: "Desenvolvimento Web com JavaScript",
    kind: "curso",
  },
];
