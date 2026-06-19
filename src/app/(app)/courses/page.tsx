"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Star, Clock, Heart, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { courses } from "@/lib/mock-data";
import type { CourseCategory } from "@/types";

const categories: (CourseCategory | "Todos")[] = [
  "Todos",
  "Marketing",
  "Vendas",
  "Finanças",
  "Gestão",
  "Automação",
  "Inteligência Artificial",
  "Branding",
  "Redes Sociais",
  "Produtividade",
];

export default function CoursesPage() {
  const [cat, setCat] = React.useState("Todos");
  const [query, setQuery] = React.useState("");

  const filtered = courses.filter((c) => {
    const matchCat = cat === "Todos" || c.category === cat;
    const matchQuery = c.title.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div>
      <PageHeader
        title="Cursos"
        description="Aprende competências práticas para o teu negócio, ao teu ritmo."
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Pesquisar cursos..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs
        tabs={categories.map((c) => ({ id: c, label: c }))}
        value={cat}
        onChange={setCat}
        className="mb-6"
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="Nenhum curso encontrado"
          description="Tenta outra pesquisa ou categoria."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Link key={c.id} href={`/courses/${c.id}`}>
              <Card className="group h-full overflow-hidden transition-all hover:-translate-y-1 hover:shadow-glow">
                <div className={`relative h-32 bg-gradient-to-br ${c.cover}`}>
                  {c.favorite && (
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                      <Heart className="h-4 w-4 fill-white text-white" />
                    </span>
                  )}
                  {c.progress === 100 && (
                    <Badge tone="success" className="absolute left-3 top-3">
                      <Award className="h-3 w-3" /> Concluído
                    </Badge>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <Badge tone="muted">{c.category}</Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {c.rating}
                    </span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 font-semibold">{c.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {c.durationHours}h
                    </span>
                    <span>{c.lessons} lições</span>
                    <span>{c.level}</span>
                  </div>
                  {c.progress > 0 && c.progress < 100 && (
                    <div className="mt-3">
                      <Progress value={c.progress} />
                      <p className="mt-1 text-xs text-muted-foreground">{c.progress}% concluído</p>
                    </div>
                  )}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
