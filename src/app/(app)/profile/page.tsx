"use client";

import Link from "next/link";
import { Flame, Sparkles, Trophy, Award, Settings, LogOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { useDemo } from "@/components/demo-provider";
import { useToast } from "@/components/ui/toast";
import { badges, courses } from "@/lib/mock-data";
import { compact } from "@/lib/utils";

export default function ProfilePage() {
  const { user, company, reset } = useDemo();
  const { toast } = useToast();
  const completed = courses.filter((c) => c.progress === 100);
  const earnedBadges = badges.filter((b) => b.earned);

  return (
    <div>
      <PageHeader title="Perfil" description="O teu percurso na SmartySquad." />

      <Card className="mb-6 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary via-fuchsia-600 to-accent" />
        <CardContent className="-mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <Avatar name={user.name} size={88} className="ring-4 ring-card" />
              <div className="pb-1">
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {company ? `${company.companyName} · ${company.sector}` : user.email}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href="/company">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" /> Editar
                </Button>
              </Link>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{user.bio}</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="p-4 text-center">
          <Trophy className="mx-auto h-6 w-6 text-warning" />
          <p className="mt-2 text-xl font-bold">Nível {user.level}</p>
          <p className="text-xs text-muted-foreground">{compact(user.xp)} XP</p>
        </Card>
        <Card className="p-4 text-center">
          <Flame className="mx-auto h-6 w-6 text-orange-500" />
          <p className="mt-2 text-xl font-bold">{user.streak}</p>
          <p className="text-xs text-muted-foreground">dias seguidos</p>
        </Card>
        <Card className="p-4 text-center">
          <Sparkles className="mx-auto h-6 w-6 text-primary" />
          <p className="mt-2 text-xl font-bold">{compact(user.knowledge)}</p>
          <p className="text-xs text-muted-foreground">Conhecimento</p>
        </Card>
        <Card className="p-4 text-center">
          <Award className="mx-auto h-6 w-6 text-success" />
          <p className="mt-2 text-xl font-bold">{earnedBadges.length}</p>
          <p className="text-xs text-muted-foreground">badges</p>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Progresso geral</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-sm">
              <span>Nível {user.level} → {user.level + 1}</span>
              <span className="text-muted-foreground">{user.xp} / {user.xpToNext} XP</span>
            </div>
            <Progress value={(user.xp / user.xpToNext) * 100} className="mt-2" />

            <p className="mb-2 mt-6 text-sm font-semibold">Cursos concluídos</p>
            <div className="space-y-2">
              {completed.length > 0 ? (
                completed.map((c) => (
                  <div key={c.id} className="flex items-center gap-3 rounded-xl border border-border p-3">
                    <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${c.cover}`} />
                    <span className="flex-1 text-sm font-medium">{c.title}</span>
                    <Badge tone="success">
                      <Award className="h-3 w-3" /> Certificado
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Ainda não concluíste cursos.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Badges</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-4 gap-3">
              {earnedBadges.map((b) => (
                <div key={b.id} className="text-center" title={b.name}>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-2xl">
                    {b.icon}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="py-5">
              <Button
                variant="outline"
                className="w-full text-danger"
                onClick={() => {
                  reset();
                  toast({ title: "Sessão demo reiniciada", description: "Os dados locais foram limpos." });
                }}
              >
                <LogOut className="h-4 w-4" /> Reiniciar demo
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
