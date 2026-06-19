"use client";

import { TrendingUp, Users, Repeat, Percent, Euro, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/shared/stat-card";
import { PageHeader } from "@/components/shared/page-header";
import { BarChart, LineChart } from "@/components/ui/chart";
import { revenueSeries, engagementSeries } from "@/lib/mock-data";

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Métricas-chave do teu negócio e da tua atividade na plataforma."
        action={<Badge tone="muted">Dados demo</Badge>}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard icon={Euro} label="Receita (mês)" value="15.600€" hint="+18%" tone="success" />
        <StatCard icon={Repeat} label="MRR" value="4.200€" hint="+12%" />
        <StatCard icon={TrendingUp} label="ARR" value="50.400€" hint="+12%" tone="accent" />
        <StatCard icon={Percent} label="Churn" value="2,1%" tone="warning" />
        <StatCard icon={Users} label="Retenção" value="94%" tone="success" />
        <StatCard icon={Clock} label="Tempo médio" value="14h 30m" tone="accent" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Evolução da receita</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart data={revenueSeries} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Engagement semanal (min/dia)</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart data={engagementSeries} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Conversão & aprendizagem</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Trial → Pago", value: "38%", width: 38 },
              { label: "Cursos concluídos", value: "62%", width: 62 },
              { label: "IA utilizada", value: "81%", width: 81 },
              { label: "Missões completas", value: "47%", width: 47 },
            ].map((m) => (
              <div key={m.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span>{m.label}</span>
                  <span className="font-semibold">{m.value}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${m.width}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Economia de Conhecimento 💎</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-border p-4">
                <p className="text-sm text-muted-foreground">Adquirido (mês)</p>
                <p className="mt-1 text-2xl font-bold text-success">+3.240</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="text-sm text-muted-foreground">Gasto (mês)</p>
                <p className="mt-1 text-2xl font-bold text-danger">−1.180</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="text-sm text-muted-foreground">Saldo líquido</p>
                <p className="mt-1 text-2xl font-bold">+2.060</p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="text-sm text-muted-foreground">Utilizadores ativos</p>
                <p className="mt-1 text-2xl font-bold">1.284</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
