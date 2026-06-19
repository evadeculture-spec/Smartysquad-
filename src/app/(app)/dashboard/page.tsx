"use client";

import Link from "next/link";
import {
  Flame,
  Sparkles,
  Trophy,
  Clock,
  BookOpen,
  Bot,
  ArrowRight,
  CheckCircle2,
  Circle,
  Target,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/shared/stat-card";
import { useDemo } from "@/components/demo-provider";
import { useToast } from "@/components/ui/toast";
import { courses, missions, events, microLessons } from "@/lib/mock-data";
import { compact } from "@/lib/utils";

export default function DashboardPage() {
  const { user, company, addKnowledge, addXp } = useDemo();
  const { toast } = useToast();

  const firstName = user.name.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 19 ? "Boa tarde" : "Boa noite";
  const inProgress = courses.filter((c) => c.progress > 0 && c.progress < 100);
  const recommended = courses.filter((c) => c.progress === 0).slice(0, 3);
  const nextEvent = events.find((e) => e.registered) ?? events[0];

  function completeMission(reward: number, xp: number, title: string) {
    addKnowledge(reward);
    addXp(xp);
    toast({ title: `Missão concluída! +${reward} 💎 +${xp} XP`, description: title });
  }

  return (
    <div className="space-y-6">
      {/* Greeting hero */}
      <Card className="overflow-hidden border-none bg-gradient-to-br from-primary via-fuchsia-600 to-accent text-white">
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-white/80">
              {greeting}, {firstName} 👋
            </p>
            <h2 className="mt-1 text-2xl font-bold">
              {company ? `Vamos fazer crescer a ${company.companyName}` : "Pronto para crescer hoje?"}
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/80">
              {company
                ? `Foco de hoje: ${company.mainGoal.toLowerCase()}. Tens 3 missões à tua espera.`
                : "Completa o teu perfil para receberes recomendações personalizadas da Smarty AI."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/ai">
                <Button variant="secondary" size="sm" className="bg-white text-primary hover:bg-white/90">
                  <Bot className="h-4 w-4" /> Falar com a Smarty AI
                </Button>
              </Link>
              {!company && (
                <Link href="/onboarding">
                  <Button variant="outline" size="sm" className="border-white/40 text-white hover:bg-white/10">
                    Completar perfil
                  </Button>
                </Link>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <div className="rounded-2xl bg-white/15 px-5 py-4 text-center">
              <Flame className="mx-auto h-6 w-6" />
              <p className="mt-1 text-2xl font-bold">{user.streak}</p>
              <p className="text-xs text-white/80">dias seguidos</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Sparkles} label="Conhecimento" value={compact(user.knowledge)} hint="+50 hoje" />
        <StatCard icon={Trophy} label="Nível atual" value={user.level} tone="warning" hint="↑ Nível 7" />
        <StatCard icon={Clock} label="Tempo estudado" value="14h 30m" tone="accent" />
        <StatCard icon={BookOpen} label="Cursos ativos" value={inProgress.length} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Continue learning */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Continua a aprender</CardTitle>
              <Link href="/courses" className="text-sm text-primary hover:underline">
                Ver todos
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {inProgress.map((c) => (
                <Link
                  key={c.id}
                  href={`/courses/${c.id}`}
                  className="flex items-center gap-4 rounded-xl border border-border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className={`h-14 w-14 shrink-0 rounded-xl bg-gradient-to-br ${c.cover}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{c.title}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Progress value={c.progress} className="flex-1" />
                      <span className="text-xs text-muted-foreground">{c.progress}%</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Recommended */}
          <Card>
            <CardHeader>
              <CardTitle>Recomendado para ti</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              {recommended.map((c) => (
                <Link
                  key={c.id}
                  href={`/courses/${c.id}`}
                  className="group rounded-xl border border-border p-3 transition-all hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <div className={`mb-3 h-20 rounded-lg bg-gradient-to-br ${c.cover}`} />
                  <Badge tone="muted" className="mb-1.5">
                    {c.category}
                  </Badge>
                  <p className="line-clamp-2 text-sm font-medium">{c.title}</p>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Micro learning */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Micro-lições de hoje</CardTitle>
              <Link href="/micro" className="text-sm text-primary hover:underline">
                Ver todas
              </Link>
            </CardHeader>
            <CardContent className="space-y-2">
              {microLessons.slice(0, 3).map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3 rounded-xl border border-border p-3"
                >
                  <span className="text-xl">{m.emoji}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{m.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {m.minutes} min · {m.category}
                    </p>
                  </div>
                  {m.done ? (
                    <CheckCircle2 className="h-5 w-5 text-success" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Level progress */}
          <Card>
            <CardHeader>
              <CardTitle>O teu progresso</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm">
                <span>Nível {user.level}</span>
                <span className="text-muted-foreground">
                  {user.xp} / {user.xpToNext} XP
                </span>
              </div>
              <Progress value={(user.xp / user.xpToNext) * 100} className="mt-2" />
              <p className="mt-2 text-xs text-muted-foreground">
                Faltam {user.xpToNext - user.xp} XP para o nível {user.level + 1}.
              </p>
            </CardContent>
          </Card>

          {/* Missions */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Missões do dia</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-2">
              {missions.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3 rounded-xl border border-border p-3"
                >
                  <span className="text-lg">{m.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{m.title}</p>
                    <p className="text-xs text-primary">+{m.reward} 💎 · +{m.xp} XP</p>
                  </div>
                  {m.done ? (
                    <Badge tone="success">Feito</Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => completeMission(m.reward, m.xp, m.title)}
                    >
                      Fazer
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Next event */}
          <Card>
            <CardHeader>
              <CardTitle>Próximo evento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Calendar className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{nextEvent.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {nextEvent.date} · {nextEvent.time} · {nextEvent.host}
                  </p>
                </div>
              </div>
              <Link href="/events">
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  Ver eventos
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
