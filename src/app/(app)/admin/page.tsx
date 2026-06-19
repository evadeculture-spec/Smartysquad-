"use client";

import * as React from "react";
import {
  Users,
  GraduationCap,
  CreditCard,
  ShoppingBag,
  Calendar,
  MessageSquare,
  Shield,
  BarChart3,
  Bot,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/shared/stat-card";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { adminUsers, courses, marketplace } from "@/lib/mock-data";
import { dateLabel } from "@/lib/utils";

const sections = [
  { id: "users", label: "Utilizadores" },
  { id: "courses", label: "Cursos" },
  { id: "marketplace", label: "Marketplace" },
  { id: "moderation", label: "Moderação" },
];

const planTone = { Pro: "success", Trial: "warning", Business: "primary" } as const;
const statusTone = { Ativo: "success", Trial: "warning", Cancelado: "danger" } as const;

export default function AdminPage() {
  const [tab, setTab] = React.useState("users");
  const { toast } = useToast();

  return (
    <div>
      <PageHeader
        title="Admin"
        description="Painel de gestão da plataforma."
        action={
          <Badge tone="primary">
            <Shield className="h-3 w-3" /> Acesso demo
          </Badge>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Users} label="Utilizadores" value="1.284" hint="+8%" />
        <StatCard icon={CreditCard} label="Subscrições" value="842" hint="+12%" tone="success" />
        <StatCard icon={GraduationCap} label="Cursos" value={courses.length} tone="accent" />
        <StatCard icon={ShoppingBag} label="Produtos" value={marketplace.length} tone="warning" />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {[
          { icon: Calendar, label: "Eventos" },
          { icon: MessageSquare, label: "Comunidade" },
          { icon: BarChart3, label: "Relatórios" },
          { icon: Bot, label: "IA" },
          { icon: FileText, label: "Conteúdos" },
          { icon: CreditCard, label: "Pagamentos" },
        ].map((s) => (
          <button
            key={s.label}
            onClick={() => toast({ title: `${s.label} (demo)` })}
            className="flex flex-col items-center gap-2 rounded-xl border border-border p-3 text-center transition-colors hover:bg-muted"
          >
            <s.icon className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium">{s.label}</span>
          </button>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-base">Gestão</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs tabs={sections} value={tab} onChange={setTab} className="mb-4" />

          {tab === "users" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="pb-2 font-medium">Utilizador</th>
                    <th className="pb-2 font-medium">Empresa</th>
                    <th className="pb-2 font-medium">Plano</th>
                    <th className="pb-2 font-medium">Estado</th>
                    <th className="pb-2 font-medium">Desde</th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map((u) => (
                    <tr key={u.id} className="border-b border-border/50">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <Avatar name={u.name} size={32} />
                          <span className="font-medium">{u.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-muted-foreground">{u.company}</td>
                      <td className="py-3">
                        <Badge tone={planTone[u.plan as keyof typeof planTone] ?? "muted"}>
                          {u.plan}
                        </Badge>
                      </td>
                      <td className="py-3">
                        <Badge tone={statusTone[u.status as keyof typeof statusTone] ?? "muted"}>
                          {u.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted-foreground">{dateLabel(u.joined)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "courses" && (
            <div className="space-y-2">
              {courses.map((c) => (
                <div key={c.id} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${c.cover}`} />
                  <span className="flex-1 text-sm font-medium">{c.title}</span>
                  <Badge tone="muted">{c.students} alunos</Badge>
                  <Badge tone="success">Publicado</Badge>
                </div>
              ))}
            </div>
          )}

          {tab === "marketplace" && (
            <div className="space-y-2">
              {marketplace.slice(0, 5).map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-xl border border-border p-3">
                  <span className="flex-1 text-sm font-medium">{m.title}</span>
                  <Badge tone="muted">{m.type}</Badge>
                  <Button size="sm" variant="outline" onClick={() => toast({ title: "Revisão (demo)" })}>
                    Rever
                  </Button>
                </div>
              ))}
            </div>
          )}

          {tab === "moderation" && (
            <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Sem itens pendentes de moderação. Tudo limpo! ✨
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
