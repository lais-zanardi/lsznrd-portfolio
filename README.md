<div align="center">

# Laís Zanardi Inocêncio — Portfólio Acadêmico & Profissional

**Desenvolvimento de Software Multiplataforma · Fatec São José dos Campos · Estagiária na Ericsson**

[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TanStack Start](https://img.shields.io/badge/TanStack_Start-SSR-FF4154?style=for-the-badge&logo=reactrouter&logoColor=white)](https://tanstack.com/start)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Ready-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)

</div>

---

## Sobre o Projeto

Portfólio web desenvolvido para apresentar minha trajetória acadêmica na **Fatec São José dos Campos** (Desenvolvimento de Software Multiplataforma), experiência profissional como estagiária na **Ericsson**, projetos práticos, habilidades técnicas e certificações.

A interface combina uma estética moderna em **Dark/Light Mode** com tipografia técnica (`Inter` + `JetBrains Mono`), efeitos sutis de vidro (`liquid-glass`), animações fluidas com **Framer Motion** e suporte completo a **internacionalização (PT-BR / EN)**.

---

## Destaques e Funcionalidades

- **Internacionalização completa (PT / EN):** Alternância instantânea de idioma em toda a aplicação com persistência em `localStorage`.
- **Tema Dark & Light:** Suporte nativo a modo escuro e modo claro com design tokens em `OKLCH`.
- **Renderização SSR & Deploy Serverless:** Construído com **TanStack Start** e **Nitro**, pronto para publicação na **Cloudflare Pages**.
- **Portfólio de Projetos Detalhado:** Cada projeto apresenta contexto semestral, problema, solução, desafios técnicos, resultados, tech stack e link direto para o repositório.
- **Credenciais Técnicas Expansíveis:** Cards das certificações da Fatec (Microcertificações e Certificações Intermediárias) com expansão independente de competências.
- **Contato Protegido:** Ação direta de contato sem exposição de e-mail em texto puro contra scrapers.

---

## Seções do Portfólio

| Seção | Descrição |
| --- | --- |
| **Apresentação** | Bio, informações acadêmicas, objetivos e áreas de interesse (Backend, DevOps, Arquitetura, Cloud e Bancos de Dados). |
| **Currículo** | Formação acadêmica, trajetória profissional na Ericsson e certificações em destaque. |
| **Portfólio** | 5 projetos práticos cobrindo Data & Web, Gestão & Logística, Microsserviços, IoT & Clima e Mobile Android. |
| **Habilidades** | Hard skills organizadas por domínio (Frontend, Backend, Mobile & IoT, Bancos de Dados e DevOps) e Soft skills. |
| **Certificações** | Credenciais técnicas da Fatec com lista interativa de competências. |
| **Contato** | Links para LinkedIn, GitHub e CTA direto para conversa. |

---

## Tech Stack

- **Framework & Roteamento:** [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) + [TanStack Query](https://tanstack.com/query)
- **Interface & Estilo:** [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Shadcn UI / Radix UI](https://ui.shadcn.com/), [Lucide React](https://lucide.dev/)
- **Animações:** [Framer Motion](https://www.framer.com/motion/)
- **Build & Deploy:** [Vite 7](https://vitejs.dev/), [Nitro](https://nitro.unjs.io/), [@cloudflare/vite-plugin](https://developers.cloudflare.com/workers/)
- **Qualidade de Código:** TypeScript (`strict`), ESLint e Prettier

---

## Estrutura do Projeto

```text
academic-portfolio/
├── src/
│   ├── assets/                   # Imagens de perfil e capas dos projetos
│   ├── components/
│   │   ├── portfolio/            # Seções principais (Nav, Hero, About, Curriculum, Projects, Skills, Certifications, Contact)
│   │   └── ui/                   # Componentes base Shadcn / Radix UI
│   ├── hooks/                    # Hooks customizados
│   ├── lib/
│   │   ├── i18n.tsx              # Provedor e dicionários PT / EN
│   │   ├── theme.tsx             # Controle de tema Dark / Light
│   │   └── utils.ts              # Utilitários de estilo (cn)
│   ├── routes/
│   │   ├── __root.tsx            # Shell HTML, providers globais e metadados
│   │   └── index.tsx             # Página principal do portfólio
│   └── styles.css                # Tokens de design, tema e utilitários visuais
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Como Executar Localmente

### Pré-requisitos
- **Node.js 20+** (ou **Bun**)
- **npm** ou **bun**

### Passos

```bash
# 1. Clone o repositório
git clone https://gitlab.com/lsznrd/academic-portfolio.git
cd academic-portfolio

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:8080`.

---

## Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Pré-visualiza o build de produção localmente |
| `npm run lint` | Executa a verificação de lint com ESLint |
| `npm run format` | Formata o código com Prettier |

---

## Contato

- **LinkedIn:** [linkedin.com/in/lais-zanardi-inocencio](https://www.linkedin.com/in/lais-zanardi-inocencio/)
- **GitHub:** [github.com/lais-zanardi](https://github.com/lais-zanardi)

---

<div align="center">
  <sub>© 2026 Laís Zanardi Inocêncio</sub>
</div>
