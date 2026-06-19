# SmartySquad

> O sistema operativo do pequeno empresário — formação, IA, comunidade, marketplace e ferramentas de crescimento, tudo num só lugar.

SmartySquad é uma plataforma SaaS premium para pequenos empresários, freelancers, empreendedores e PMEs. Junta formação prática, um mentor de IA, gamificação, marketplace, outsourcing, comunidade e analytics numa experiência rápida, bonita e viciante.

**Modelo de negócio:** trial gratuito de 3 dias, depois **19,99 €/mês** (plano Pro). Arquitetura preparada para múltiplos planos.

---

## ✨ Funcionalidades implementadas

| Área | Descrição |
|------|-----------|
| 🏠 **Landing page** | Hero, proposta de valor, como funciona, funcionalidades, IA, cursos, gamificação, pricing, FAQ e CTA — com animações e dark/light mode. |
| 🔐 **Auth demo** | Páginas de login e signup visuais + botão "Entrar em modo demo". Arquitetura pronta para NextAuth. |
| 🧭 **Onboarding** | Fluxo multi-passo que recolhe o perfil da empresa e personaliza a app. |
| 📊 **Dashboard** | Centro de comando com saudação personalizada, XP, nível, streak, Conhecimento, cursos, missões e próximo evento. |
| 🤖 **Smarty AI** | Chat com IA (modo demo), 10 categorias de ações, prompts rápidos e histórico. Camada `ai-provider` isolada, pronta para OpenAI/Claude. |
| 🎓 **Cursos** | Lista com filtros/pesquisa + página de detalhe com módulos, lições, notas, recursos e "Perguntar à IA". |
| ⚡ **Micro-learning** | Lições de 5/10/15 min com objetivo diário estilo Duolingo. |
| 🏆 **Gamificação** | XP, níveis, badges, streaks, missões, desafios e ranking. |
| 💎 **Conhecimento** | Moeda interna com carteira, formas de ganhar/gastar e histórico de transações. |
| 🛍️ **Marketplace** | Templates, prompts, automações, mentorias e mais — com filtros e checkout demo. |
| 💼 **Outsourcing** | Projetos + especialistas estilo Upwork, com publicação de projeto e propostas. |
| 👥 **Comunidade** | Feed com publicações, gostos, grupos e especialistas a seguir. |
| 📅 **Eventos** | Workshops, masterclasses e encontros com inscrição demo. |
| 💬 **Mensagens** | Chat de duas colunas com especialistas, grupos e Smarty AI. |
| 🔔 **Notificações** | Centro de notificações + preferências (in-app/email/push). |
| 🏢 **Perfil da empresa** | Gestão completa dos dados usados pela IA. |
| 🙋 **Perfil do utilizador** | Estatísticas, badges, cursos concluídos e certificados. |
| 🛡️ **Admin demo** | Painel com utilizadores, cursos, marketplace e moderação. |
| 📈 **Analytics** | Receita, MRR, ARR, churn, retenção, conversão e gráficos. |
| 💳 **Pricing** | 3 planos, trial de 3 dias e camada Stripe preparada. |

**Design system:** botões, cards, badges, inputs, tabs, modais, toasts, skeletons, empty states, sidebar, topbar, command menu (⌘K), navegação mobile, dark/light mode.

---

## 🧱 Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (design tokens via CSS variables, dark/light)
- **Framer Motion** (animações)
- **lucide-react** (ícones)
- **next-themes** (tema)
- Camadas preparadas para **Supabase/PostgreSQL**, **Stripe** e **OpenAI/Anthropic**

A app corre 100% em **modo demo** com dados mockados ricos (PT-PT), sem necessidade de backend.

---

## 🚀 Como correr localmente

```bash
# 1. Instalar dependências
npm install

# 2. (opcional) variáveis de ambiente
cp .env.example .env.local

# 3. Arrancar em desenvolvimento
npm run dev
# → http://localhost:3000

# 4. Build de produção
npm run build && npm start
```

Requer Node.js ≥ 18.18.

---

## 🔑 Variáveis de ambiente

Copia `.env.example` para `.env.local`. **Todas são opcionais** — sem elas a app corre em modo demo.

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=SmartySquad

DATABASE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_ID_PRO=

OPENAI_API_KEY=
ANTHROPIC_API_KEY=

NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```

- **AI real:** define `OPENAI_API_KEY` ou `ANTHROPIC_API_KEY` e implementa `liveCompletion` em `src/lib/ai-provider.ts`.
- **Pagamentos reais:** define as chaves Stripe e implementa `createCheckoutSession` em `src/lib/stripe.ts`.

---

## ▲ Deploy na Vercel (passos para iPad/desktop)

O projeto está **Vercel-ready** (inclui `vercel.json`). Para publicar:

1. Abre **[vercel.com](https://vercel.com)** e entra com a conta GitHub.
2. **Add New → Project** e importa o repositório `Smartysquad-`.
3. Seleciona a branch `claude/smartysquad-saas-mvp-9e9n4r` (ou faz merge para `main` primeiro).
4. Framework detetado automaticamente: **Next.js**. Mantém os defaults (`npm install` / `next build`).
5. (Opcional) Adiciona as variáveis de ambiente do `.env.example`. **Não são necessárias** para o modo demo.
6. Clica **Deploy**. Em ~1 min recebes um link `https://<projeto>.vercel.app`.

A partir daí, **cada push para a branch faz deploy automático** (preview por commit + produção na branch de produção).

---

## 📁 Estrutura

```
src/
  app/
    page.tsx                 # Landing page
    login/  signup/  onboarding/
    not-found.tsx
    (app)/                   # Área autenticada (sidebar + topbar + mobile nav)
      layout.tsx
      dashboard/  ai/  courses/  courses/[id]/
      micro/  gamification/  wallet/  marketplace/
      outsourcing/  community/  events/  messages/
      notifications/  company/  profile/  analytics/
      admin/  pricing/
  components/
    ui/                      # Design system (button, card, modal, toast, chart...)
    layout/                  # Sidebar, topbar, mobile nav, app shell
    landing/  auth/  shared/
    providers.tsx  theme-provider.tsx  demo-provider.tsx  logo.tsx
  lib/
    mock-data.ts             # Dados demo (PT-PT)
    ai-provider.ts           # Camada de IA (demo → OpenAI/Claude)
    stripe.ts                # Camada de billing (demo → Stripe)
    nav.ts  utils.ts
  types/
    index.ts
```

---

## 🗺️ Roadmap

- [ ] Autenticação real (NextAuth + Supabase)
- [ ] Persistência em PostgreSQL via Prisma
- [ ] IA ao vivo (OpenAI/Claude) com streaming
- [ ] Checkout e webhooks Stripe
- [ ] Upload de vídeos de cursos e certificados em PDF
- [ ] Notificações push e email (Resend)
- [ ] App mobile (PWA)

---

## 📌 Estado atual

✅ MVP funcional e navegável · ✅ Build sem erros · ✅ Responsivo (desktop/iPad/mobile) · ✅ Dark & light mode · ✅ Vercel-ready · 🟡 Integrações externas em modo demo (prontas a ligar)

Feito com 💜 em Portugal.
