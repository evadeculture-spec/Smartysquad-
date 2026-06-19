"use client";

import { ArrowUpRight, ArrowDownRight, Sparkles, Gift, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { useDemo } from "@/components/demo-provider";
import { useToast } from "@/components/ui/toast";
import { knowledgeTx } from "@/lib/mock-data";
import { dateLabel } from "@/lib/utils";

const earnWays = [
  { icon: "🔥", label: "Login diário", value: "+20" },
  { icon: "📚", label: "Concluir curso", value: "+200" },
  { icon: "⚡", label: "Micro-lição", value: "+15" },
  { icon: "🎯", label: "Missão diária", value: "+30" },
  { icon: "🏆", label: "Desafio semanal", value: "+150" },
  { icon: "🤝", label: "Indicar um amigo", value: "+300" },
];

export default function WalletPage() {
  const { user, addKnowledge } = useDemo();
  const { toast } = useToast();

  return (
    <div>
      <PageHeader
        title="Conhecimento"
        description="A tua moeda de crescimento. Ganha ao aprender, gasta no que te faz evoluir."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="overflow-hidden border-none bg-gradient-to-br from-primary via-fuchsia-600 to-accent text-white lg:col-span-2">
          <CardContent>
            <p className="flex items-center gap-2 text-sm text-white/80">
              <Sparkles className="h-4 w-4" /> Saldo de Conhecimento
            </p>
            <h2 className="mt-2 text-5xl font-bold">{user.knowledge.toLocaleString("pt-PT")}</h2>
            <div className="mt-6 flex gap-3">
              <Button
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
                onClick={() => {
                  addKnowledge(50);
                  toast({ title: "Ganhaste 50 Conhecimento! 💎", description: "Bónus de login diário." });
                }}
              >
                <Gift className="h-4 w-4" /> Resgatar bónus diário
              </Button>
              <Button
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10"
                onClick={() => toast({ title: "Em breve", description: "Compra de Conhecimento disponível em breve." })}
              >
                <Plus className="h-4 w-4" /> Comprar
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Como ganhar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {earnWays.map((w) => (
              <div key={w.label} className="flex items-center gap-3 rounded-xl border border-border p-2.5">
                <span className="text-lg">{w.icon}</span>
                <span className="flex-1 text-sm">{w.label}</span>
                <Badge tone="success">{w.value} 💎</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Histórico de transações</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          {knowledgeTx.map((tx) => (
            <div key={tx.id} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-muted/50">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  tx.type === "earn" ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                }`}
              >
                {tx.type === "earn" ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{tx.label}</p>
                <p className="text-xs text-muted-foreground">{dateLabel(tx.date)}</p>
              </div>
              <span
                className={`text-sm font-semibold ${
                  tx.type === "earn" ? "text-success" : "text-danger"
                }`}
              >
                {tx.amount > 0 ? "+" : ""}
                {tx.amount} 💎
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
