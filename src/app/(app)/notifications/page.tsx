"use client";

import * as React from "react";
import { Bell, GraduationCap, Users, CreditCard, Bot, Info, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";
import { notifications } from "@/lib/mock-data";
import type { Notification } from "@/types";
import { cn } from "@/lib/utils";

const icons = {
  course: GraduationCap,
  community: Users,
  billing: CreditCard,
  ai: Bot,
  system: Info,
};

export default function NotificationsPage() {
  const [list, setList] = React.useState<Notification[]>(notifications);
  const { toast } = useToast();
  const unread = list.filter((n) => !n.read).length;

  function markAll() {
    setList((l) => l.map((n) => ({ ...n, read: true })));
    toast({ title: "Tudo marcado como lido" });
  }

  return (
    <div>
      <PageHeader
        title="Notificações"
        description={unread > 0 ? `Tens ${unread} por ler.` : "Estás em dia! 🎉"}
        action={
          unread > 0 ? (
            <Button variant="outline" onClick={markAll}>
              <Check className="h-4 w-4" /> Marcar todas como lidas
            </Button>
          ) : undefined
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-2 lg:col-span-2">
          {list.length === 0 ? (
            <EmptyState icon={Bell} title="Sem notificações" description="Vais ver aqui novidades." />
          ) : (
            list.map((n) => {
              const Icon = icons[n.type];
              return (
                <Card
                  key={n.id}
                  className={cn("transition-colors", !n.read && "border-primary/30 bg-primary/[0.03]")}
                >
                  <CardContent className="flex items-start gap-3 py-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{n.title}</p>
                        {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{n.time}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">Preferências</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Notificações in-app", on: true },
              { label: "Email", on: true },
              { label: "Push (browser)", on: false },
              { label: "Resumo semanal", on: true },
            ].map((p) => (
              <div key={p.label} className="flex items-center justify-between">
                <span className="text-sm">{p.label}</span>
                <Badge tone={p.on ? "success" : "muted"}>{p.on ? "Ativo" : "Inativo"}</Badge>
              </div>
            ))}
            <p className="pt-2 text-xs text-muted-foreground">
              Preferências de email e push preparadas para ligação a serviço real.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
