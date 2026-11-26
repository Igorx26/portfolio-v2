# Portfólio 2.0 — Igor Martins Silva

Segunda versão do meu portfólio pessoal, construída com **Next.js (App Router)**, **TypeScript** e **Tailwind CSS**, seguindo uma direção editorial minimalista com foco em tipografia, clareza e micro-interações contidas.

## Stack

- **Framework:** Next.js 15 (App Router, SSG)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4 + tokens semânticos de tema claro/escuro
- **Temas:** `next-themes` (suporte automático ao tema do sistema + alternância manual)
- **Ícones:** Lucide Icons + SVGs inline para tecnologias
- **Deploy:** Vercel

## Como adicionar um novo projeto

Todos os projetos são gerenciados de forma centralizada em `src/data/projects.ts`. Ao adicionar um novo item ao array `projects`:

1. O card aparece automaticamente na seção **Projetos** da página inicial.
2. A rota dedicada `/projetos/<slug>` é gerada estaticamente no build (`generateStaticParams`).
3. Os metadados de SEO e OpenGraph são configurados automaticamente.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.
