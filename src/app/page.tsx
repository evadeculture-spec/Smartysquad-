import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  GraduationCap,
  ShoppingBag,
  Users,
  Trophy,
  Sparkles,
  Zap,
  Workflow,
  Star,
  Briefcase,
} from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Reveal } from "@/components/landing/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/logo";
import { plans } from "@/lib/stripe";
import { eur } from "@/lib/utils";

const features = [
  { icon: Bot, title: "Smarty AI", desc: "Um mentor de IA que conhece o teu negócio e cria planos, conteúdos e estratégias em segundos." },
  { icon: GraduationCap, title: "Formação prática", desc: "Cursos e micro-lições de 5 minutos sobre marketing, vendas, finanças e IA." },
  { icon: Trophy, title: "Gamificação", desc: "XP, níveis, badges e streaks que te dão vontade de voltar todos os dias." },
  { icon: ShoppingBag, title: "Marketplace", desc: "Templates, prompts, automações e serviços prontos a usar no teu negócio." },
  { icon: Users, title: "Comunidade", desc: "Liga-te a outros empreendedores, partilha e aprende com quem já passou por aí." },
  { icon: Briefcase, title: "Outsourcing", desc: "Encontra especialistas de confiança para o que não queres fazer sozinho." },
];

const steps = [
  { n: "01", title: "Cria o teu perfil", desc: "Conta-nos sobre a tua empresa em 2 minutos. A IA personaliza tudo a partir daí." },
  { n: "02", title: "Aprende e age", desc: "Segue planos diários, cursos rápidos e missões adaptadas aos teus objetivos." },
  { n: "03", title: "Cresce com dados", desc: "Acompanha o teu progresso, ganha Conhecimento e desbloqueia ferramentas premium." },
];

const aiActions = [
  "Analisar o meu negócio",
  "Plano de marketing 90 dias",
  "Calendário de conteúdos",
  "Escrever emails de venda",
  "Plano financeiro simples",
  "Estratégia de vendas",
];

const faqs = [
  { q: "Preciso de cartão de crédito para experimentar?", a: "Não. Podes entrar em modo demo agora mesmo, sem cartão. O trial de 3 dias do plano Pro também começa sem compromisso." },
  { q: "Para quem é a SmartySquad?", a: "Para pequenos empresários, freelancers, empreendedores e PMEs que querem crescer com método, formação e tecnologia num só lugar." },
  { q: "A IA funciona mesmo?", a: "Sim. A Smarty AI ajuda-te a criar planos, conteúdos e estratégias. Na demo as respostas são geradas localmente; em produção liga-se à OpenAI ou Claude." },
  { q: "O que é o Conhecimento?", a: "É a nossa moeda interna. Ganhas Conhecimento ao aprender e completar missões, e usa-lo em templates, workshops e ferramentas premium." },
  { q: "Posso cancelar quando quiser?", a: "Claro. Sem fidelização. Cancelas com um clique e mantens o acesso até ao fim do período pago." },
];

export default function LandingPage() {
  const pro = plans.find((p) => p.id === "pro")!;

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35]" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
          <Reveal>
            <Badge tone="primary" className="mb-6">
              <Sparkles className="h-3.5 w-3.5" /> O sistema operativo do pequeno empresário
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight sm:text-6xl">
              Tudo o que o teu negócio precisa para{" "}
              <span className="text-gradient">crescer</span>, num só lugar.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              Formação, inteligência artificial, comunidade, marketplace e ferramentas de
              crescimento. Pensado para empreendedores e PMEs que querem ir mais longe, mais rápido.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Começar grátis — 3 dias <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Entrar em modo demo
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Sem cartão de crédito · Depois {eur(pro.priceEur)}/mês · Cancela quando quiseres
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mx-auto mt-16 max-w-5xl">
              <div className="rounded-3xl border border-border bg-card p-2 shadow-glow">
                <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-card to-accent/10 p-6 sm:p-10">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      { k: "12", l: "dias de streak 🔥" },
                      { k: "1.450", l: "Conhecimento ganho 💎" },
                      { k: "Nível 7", l: "a caminho do 8 🚀" },
                    ].map((s) => (
                      <div key={s.l} className="rounded-2xl border border-border bg-card/80 p-5 text-left">
                        <p className="text-3xl font-bold">{s.k}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{s.l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Logos / trust */}
      <section className="border-y border-border/60 bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-center text-sm text-muted-foreground">
            A plataforma que junta o que estava espalhado por 10 ferramentas diferentes
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="funcionalidades" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Um produto, dez superpoderes
            </h2>
            <p className="mt-4 text-muted-foreground">
              Deixa de saltar entre apps. A SmartySquad reúne tudo o que precisas para gerir e fazer
              crescer o teu negócio.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-glow">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="como-funciona" className="border-y border-border/60 bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Como funciona</h2>
              <p className="mt-4 text-muted-foreground">
                Do registo ao crescimento em três passos simples.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="relative rounded-2xl border border-border bg-card p-7">
                  <span className="text-4xl font-bold text-gradient">{s.n}</span>
                  <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <Badge tone="primary" className="mb-4">
                <Bot className="h-3.5 w-3.5" /> Smarty AI
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Um consultor de IA que nunca dorme
              </h2>
              <p className="mt-4 text-muted-foreground">
                A Smarty AI conhece o teu setor, os teus objetivos e os teus desafios. Pede um plano
                de marketing, um calendário de conteúdos ou uma estratégia de vendas — e recebe algo
                pronto a usar.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {aiActions.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-sm"
                  >
                    {a}
                  </span>
                ))}
              </div>
              <Link href="/ai" className="mt-7 inline-block">
                <Button>
                  Experimentar a Smarty AI <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-5 shadow-glow">
              <div className="space-y-4">
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm text-primary-foreground">
                  Dá-me 3 ideias de conteúdo para o Instagram esta semana.
                </div>
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm">
                  <p className="font-medium">Com base no Atelier Luz (decoração sustentável):</p>
                  <ul className="mt-2 space-y-1.5 text-muted-foreground">
                    <li>🎬 Bastidores de como uma peça é feita à mão</li>
                    <li>💡 Dica: como decorar de forma sustentável</li>
                    <li>⭐ Testemunho de um cliente feliz</li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Courses + gamification combined */}
      <section id="cursos" className="border-y border-border/60 bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <Badge tone="accent" className="mb-4">
                  <GraduationCap className="h-3.5 w-3.5" /> Formação
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight">Aprende em micro-doses diárias</h2>
                <p className="mt-4 text-muted-foreground">
                  Cursos completos e lições de 5, 10 ou 15 minutos. Uma experiência tipo Duolingo
                  para donos de negócio — clara, motivante e viciante.
                </p>
                <ul className="mt-6 space-y-3">
                  {["Marketing, Vendas, Finanças, IA e mais", "Certificados ao concluir", "Notas e perguntas à IA em cada aula"].map(
                    (t) => (
                      <li key={t} className="flex items-center gap-3 text-sm">
                        <Check className="h-5 w-5 text-success" /> {t}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <Badge tone="warning" className="mb-4">
                  <Zap className="h-3.5 w-3.5" /> Gamificação
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight">Progride como num jogo</h2>
                <p className="mt-4 text-muted-foreground">
                  Ganha XP, sobe de nível, mantém streaks e desbloqueia badges. Cada ação no teu
                  negócio é recompensada com Conhecimento.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { i: Trophy, t: "Níveis e XP" },
                    { i: Zap, t: "Streaks diários" },
                    { i: Star, t: "Badges raras" },
                    { i: Workflow, t: "Missões diárias" },
                  ].map((x) => (
                    <div key={x.t} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                      <x.i className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">{x.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Preços simples e justos</h2>
            <p className="mt-4 text-muted-foreground">
              Começa grátis durante 3 dias. Depois, um preço só. Sem surpresas.
            </p>
          </div>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border bg-card p-6 ${
                  p.highlight ? "border-primary shadow-glow" : "border-border"
                }`}
              >
                {p.highlight && (
                  <Badge tone="primary" className="absolute -top-3 left-1/2 -translate-x-1/2">
                    Mais popular
                  </Badge>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-4xl font-bold">{eur(p.priceEur)}</span>
                  <span className="mb-1 text-sm text-muted-foreground">/{p.interval}</span>
                </div>
                {p.trialDays > 0 && (
                  <p className="mt-1 text-sm text-primary">{p.trialDays} dias grátis</p>
                )}
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/pricing" className="mt-6">
                  <Button variant={p.highlight ? "primary" : "outline"} className="w-full">
                    {p.priceEur === 0 ? "Começar grátis" : "Escolher plano"}
                  </Button>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-border/60 bg-muted/30 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
              Perguntas frequentes
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="group rounded-2xl border border-border bg-card p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                    {f.q}
                    <span className="text-muted-foreground transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary via-fuchsia-600 to-accent p-10 text-center text-white sm:p-16">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                Pronto para dar o próximo passo no teu negócio?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/80">
                Junta-te a empreendedores que estão a crescer com a SmartySquad. Começa hoje, grátis.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/signup">
                  <Button size="lg" variant="secondary" className="w-full bg-white text-primary hover:bg-white/90 sm:w-auto">
                    Criar conta grátis <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline" className="w-full border-white/40 text-white hover:bg-white/10 sm:w-auto">
                    Ver a demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <Logo />
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} SmartySquad. Feito com 💜 em Portugal.
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <Link href="/pricing" className="hover:text-foreground">
                Preços
              </Link>
              <Link href="/login" className="hover:text-foreground">
                Entrar
              </Link>
              <Link href="/dashboard" className="hover:text-foreground">
                Demo
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
