"use client";

import * as React from "react";
import { Calendar, Clock, Users, MapPin, Video, Bell } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { events } from "@/lib/mock-data";
import type { Event } from "@/types";

const typeTone = {
  Workshop: "accent",
  Masterclass: "primary",
  Online: "success",
  Presencial: "warning",
} as const;

export default function EventsPage() {
  const [filter, setFilter] = React.useState("all");
  const { toast } = useToast();
  const [registered, setRegistered] = React.useState<string[]>(
    events.filter((e) => e.registered).map((e) => e.id),
  );

  const list = events.filter((e) => filter === "all" || e.type === filter);

  function toggle(e: Event) {
    if (registered.includes(e.id)) {
      setRegistered((r) => r.filter((id) => id !== e.id));
      toast({ title: "Inscrição cancelada", description: e.title });
    } else {
      setRegistered((r) => [...r, e.id]);
      toast({ title: "Inscrito! 🎉", description: `Vais receber um lembrete para "${e.title}".` });
    }
  }

  return (
    <div>
      <PageHeader
        title="Eventos"
        description="Workshops, masterclasses e encontros para aprenderes e fazeres networking."
      />

      <Tabs
        tabs={[
          { id: "all", label: "Todos" },
          { id: "Masterclass", label: "Masterclasses" },
          { id: "Workshop", label: "Workshops" },
          { id: "Online", label: "Online" },
          { id: "Presencial", label: "Presencial" },
        ]}
        value={filter}
        onChange={setFilter}
        className="mb-6"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((e) => {
          const isReg = registered.includes(e.id);
          const day = new Date(e.date).toLocaleDateString("pt-PT", { day: "2-digit" });
          const month = new Date(e.date).toLocaleDateString("pt-PT", { month: "short" });
          return (
            <Card key={e.id}>
              <CardContent className="flex gap-4">
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="text-xl font-bold">{day}</span>
                  <span className="text-xs uppercase">{month}</span>
                </div>
                <div className="flex-1">
                  <Badge tone={typeTone[e.type]}>
                    {e.type === "Presencial" ? (
                      <MapPin className="h-3 w-3" />
                    ) : (
                      <Video className="h-3 w-3" />
                    )}
                    {e.type}
                  </Badge>
                  <h3 className="mt-1.5 font-semibold">{e.title}</h3>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {e.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {e.attendees}
                    </span>
                    <span>{e.host}</span>
                  </div>
                  <Button
                    size="sm"
                    variant={isReg ? "secondary" : "primary"}
                    className="mt-3"
                    onClick={() => toggle(e)}
                  >
                    {isReg ? (
                      <>
                        <Bell className="h-4 w-4" /> Inscrito
                      </>
                    ) : (
                      <>
                        <Calendar className="h-4 w-4" /> Inscrever
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
