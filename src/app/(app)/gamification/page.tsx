"use client";

import { Trophy, Flame, Star, Crown, Medal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/shared/stat-card";
import { PageHeader } from "@/components/shared/page-header";
import { useDemo } from "@/components/demo-provider";
import { badges, missions, ranking } from "@/lib/mock-data";
import { compact } from "@/lib/utils";

const tierColor: Record<string, string> = {
  bronze: "from-amber-600 to-amber-800",
  prata: "from-slate-300 to-slate-500",
  ouro: "from-yellow-400 to-amber-500",
  platina: "from-cyan-300 to-violet-400",
};

export default function GamificationPage() {
  const { user } = useDemo();

  return (
    <div>
      <PageHeader
        title="Gamificação"
        description="Transforma o crescimento do teu negócio num jogo que vale a pena jogar."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Trophy} label="Nível" value={user.level} tone="warning" />
        <StatCard icon={Star} label="XP total" value={compact(user.xp)} />
        <StatCard icon={Flame} label="Streak" value={`${user.streak} dias`} tone="accent" />
        <StatCard icon={Medal} label="Badges" value={`${badges.filter((b) => b.earned).length}/${badges.length}`} tone="success" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Conquistas</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className={`rounded-2xl border p-4 text-center transition-all ${
                    b.earned ? "border-border" : "border-dashed border-border opacity-60"
                  }`}
                >
                  <div
                    className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl ${
                      b.earned ? tierColor[b.tier] : "from-muted to-muted grayscale"
                    }`}
                  >
                    {b.icon}
                  </div>
                  <p className="mt-2 text-sm font-semibold">{b.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{b.description}</p>
                  <Badge tone={b.earned ? "success" : "muted"} className="mt-2 capitalize">
                    {b.earned ? "Conquistada" : b.tier}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Desafios da semana</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {missions.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <span className="text-lg">{m.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{m.title}</p>
                    <Progress value={m.done ? 100 : 40} className="mt-2" />
                  </div>
                  <Badge tone={m.done ? "success" : "primary"}>+{m.reward} 💎</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
              <Crown className="h-4 w-4 text-warning" />
              <CardTitle>Ranking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {ranking.map((r) => (
                <div
                  key={r.rank}
                  className={`flex items-center gap-3 rounded-xl p-2.5 ${
                    r.isYou ? "bg-primary/10" : ""
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold ${
                      r.rank <= 3 ? "bg-warning/20 text-warning" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {r.rank}
                  </span>
                  <span className="flex-1 text-sm font-medium">
                    {r.name} {r.isYou && <span className="text-xs text-primary">(tu)</span>}
                  </span>
                  <span className="text-sm text-muted-foreground">{compact(r.xp)} XP</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-none bg-gradient-to-br from-primary to-accent text-white">
            <CardContent>
              <p className="text-sm text-white/80">Próximo nível</p>
              <h3 className="mt-1 text-xl font-bold">Nível {user.level + 1}</h3>
              <Progress value={(user.xp / user.xpToNext) * 100} className="mt-3 bg-white/30" />
              <p className="mt-2 text-sm text-white/80">
                Faltam {user.xpToNext - user.xp} XP. Continua assim! 💪
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
