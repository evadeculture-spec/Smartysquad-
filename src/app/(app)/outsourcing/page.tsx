"use client";

import * as React from "react";
import { Plus, Star, Briefcase, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { Modal } from "@/components/ui/modal";
import { Avatar } from "@/components/ui/avatar";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { outsourcingProjects, specialists } from "@/lib/mock-data";
import { dateLabel } from "@/lib/utils";

const statusTone = {
  Aberto: "success",
  "Em curso": "warning",
  Concluído: "muted",
} as const;

export default function OutsourcingPage() {
  const [view, setView] = React.useState("projects");
  const [postOpen, setPostOpen] = React.useState(false);
  const { toast } = useToast();

  return (
    <div>
      <PageHeader
        title="Outsourcing"
        description="Encontra especialistas de confiança ou publica um projeto e recebe propostas."
        action={
          <Button onClick={() => setPostOpen(true)}>
            <Plus className="h-4 w-4" /> Publicar projeto
          </Button>
        }
      />

      <Tabs
        tabs={[
          { id: "projects", label: "Projetos", count: outsourcingProjects.length },
          { id: "specialists", label: "Especialistas", count: specialists.length },
        ]}
        value={view}
        onChange={setView}
        className="mb-6"
      />

      {view === "projects" ? (
        <div className="space-y-3">
          {outsourcingProjects.map((p) => (
            <Card key={p.id}>
              <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{p.title}</h3>
                      <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {p.category} · {p.postedBy} · <Clock className="inline h-3 w-3" />{" "}
                      {dateLabel(p.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                  <div className="text-right">
                    <p className="font-semibold">{p.budget}</p>
                    <p className="text-xs text-muted-foreground">{p.proposals} propostas</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast({ title: "Proposta enviada (demo)", description: p.title })}
                  >
                    Propor
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {specialists.map((s) => (
            <Card key={s.id}>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} size={48} />
                  <div className="flex-1">
                    <p className="font-semibold">{s.name}</p>
                    <p className="text-sm text-muted-foreground">{s.role}</p>
                  </div>
                  {s.available ? (
                    <Badge tone="success">Disponível</Badge>
                  ) : (
                    <Badge tone="muted">Ocupado</Badge>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.skills.map((skill) => (
                    <Badge key={skill} tone="muted">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-warning text-warning" /> {s.rating} · {s.rate}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => toast({ title: "Mensagem enviada (demo)", description: `Conversa iniciada com ${s.name}.` })}
                  >
                    Contactar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Modal open={postOpen} onClose={() => setPostOpen(false)} title="Publicar projeto">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPostOpen(false);
            toast({ title: "Projeto publicado! 🚀", description: "Vais começar a receber propostas (demo)." });
          }}
          className="space-y-4"
        >
          <div>
            <Label>Título do projeto</Label>
            <Input placeholder="Ex.: Redesign do website" required />
          </div>
          <div>
            <Label>Categoria</Label>
            <Select>
              {["Design", "Marketing", "Web", "Automação", "Vídeo", "Contabilidade", "Legal", "Consultoria", "IA"].map(
                (c) => (
                  <option key={c}>{c}</option>
                ),
              )}
            </Select>
          </div>
          <div>
            <Label>Orçamento</Label>
            <Input placeholder="Ex.: 500€ - 1.000€" />
          </div>
          <div>
            <Label>Descrição</Label>
            <Textarea placeholder="Descreve o que precisas..." />
          </div>
          <Button type="submit" className="w-full">
            Publicar projeto
          </Button>
        </form>
      </Modal>
    </div>
  );
}
