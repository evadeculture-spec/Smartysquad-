"use client";

import * as React from "react";
import { Zap, CheckCircle2, Play, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/components/demo-provider";
import { microLessons } from "@/lib/mock-data";

export default function MicroPage() {
  const [filter, setFilter] = React.useState("all");
  const { toast } = useToast();
  const { addKnowledge, addXp } = useDemo();
  const [done, setDone] = React.useState<string[]>(
    microLessons.filter((m) => m.done).map((m) => m.id),
  );

  const tabs = [
    { id: "all", label: "Todas" },
    { id: "5", label: "5 min" },
    { id: "10", label: "10 min" },
    { id: "15", label: "15 min" },
  ];

  const list = microLessons.filter((m) => filter === "all" || String(m.minutes) === filter);
  const completedToday = done.length;

  function complete(id: string, title: string) {
    if (done.includes(id)) return;
    setDone((d) => [...d, id]);
    addKnowledge(15);
    addXp(40);
    toast({ title: "Lição concluída! +15 💎 +40 XP", description: title });
  }

  return (
    <div>
      <PageHeader
        title="Micro-learning"
        description="Pequenas doses de conhecimento. Grandes resultados. Aprende em 5 minutos por dia."
      />

      <Card className="mb-6 overflow-hidden border-none bg-gradient-to-br from-amber-500 to-orange-500 text-white">
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm text-white/90">
              <Flame className="h-4 w-4" /> Objetivo diário
            </p>
            <h3 className="mt-1 text-2xl font-bold">{completedToday} / 3 lições hoje</h3>
            <Progress value={(completedToday / 3) * 100} className="mt-3 max-w-xs bg-white/30" />
          </div>
          <div className="hidden text-6xl sm:block">🎯</div>
        </CardContent>
      </Card>

      <Tabs tabs={tabs} value={filter} onChange={setFilter} className="mb-6" />

      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((m) => {
          const isDone = done.includes(m.id);
          return (
            <Card key={m.id} className="p-5">
              <div className="flex items-start gap-4">
                <span className="text-3xl">{m.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge tone="warning">
                      <Zap className="h-3 w-3" /> {m.minutes} min
                    </Badge>
                    <Badge tone="muted">{m.category}</Badge>
                  </div>
                  <h3 className="mt-2 font-semibold">{m.title}</h3>
                </div>
              </div>
              <Button
                className="mt-4 w-full"
                variant={isDone ? "secondary" : "primary"}
                onClick={() => complete(m.id, m.title)}
                disabled={isDone}
              >
                {isDone ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Concluída
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" /> Começar
                  </>
                )}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
