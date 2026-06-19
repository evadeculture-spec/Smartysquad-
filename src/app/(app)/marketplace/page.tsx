"use client";

import * as React from "react";
import { Search, Star, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { marketplace } from "@/lib/mock-data";
import { eur } from "@/lib/utils";
import type { MarketplaceItem, ProductType } from "@/types";

const types: (ProductType | "Todos")[] = [
  "Todos",
  "Template",
  "Prompt",
  "Automação",
  "Mentoria",
  "Consultoria",
  "Documento",
  "Ferramenta",
];

export default function MarketplacePage() {
  const [type, setType] = React.useState("Todos");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<MarketplaceItem | null>(null);
  const { toast } = useToast();

  const list = marketplace.filter((m) => {
    const matchType = type === "Todos" || m.type === type;
    const matchQuery = m.title.toLowerCase().includes(query.toLowerCase());
    return matchType && matchQuery;
  });

  return (
    <div>
      <PageHeader
        title="Marketplace"
        description="Templates, prompts, automações e serviços prontos a impulsionar o teu negócio."
      />

      <div className="mb-5 relative sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Pesquisar no marketplace..."
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <Tabs
        tabs={types.map((t) => ({ id: t, label: t }))}
        value={type}
        onChange={setType}
        className="mb-6"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <Card key={m.id} className="group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-glow">
            <div className={`relative h-28 bg-gradient-to-br ${m.cover}`}>
              {m.featured && (
                <Badge tone="warning" className="absolute left-3 top-3">
                  <Sparkles className="h-3 w-3" /> Destaque
                </Badge>
              )}
            </div>
            <CardContent className="flex flex-1 flex-col">
              <div className="flex items-center justify-between">
                <Badge tone="muted">{m.type}</Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {m.rating} ({m.reviews})
                </span>
              </div>
              <h3 className="mt-2 font-semibold">{m.title}</h3>
              <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted-foreground">{m.description}</p>
              <p className="mt-2 text-xs text-muted-foreground">por {m.seller}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {m.priceEur != null && <span className="font-bold">{eur(m.priceEur)}</span>}
                  {m.priceKnowledge != null && (
                    <Badge tone="primary">{m.priceKnowledge} 💎</Badge>
                  )}
                </div>
                <Button size="sm" onClick={() => setSelected(m)}>
                  Ver
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title}>
        {selected && (
          <div>
            <div className={`h-32 rounded-xl bg-gradient-to-br ${selected.cover}`} />
            <div className="mt-4 flex items-center gap-2">
              <Badge tone="muted">{selected.type}</Badge>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="h-4 w-4 fill-warning text-warning" /> {selected.rating} ·{" "}
                {selected.reviews} avaliações
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{selected.description}</p>
            <p className="mt-2 text-sm">
              Vendido por <span className="font-medium">{selected.seller}</span>
            </p>
            <div className="mt-5 flex gap-2">
              <Button
                className="flex-1"
                onClick={() => {
                  toast({ title: "Compra simulada ✅", description: `${selected.title} adicionado à tua biblioteca (demo).` });
                  setSelected(null);
                }}
              >
                Comprar {selected.priceEur != null ? eur(selected.priceEur) : ""}
              </Button>
              {selected.priceKnowledge != null && (
                <Button
                  variant="outline"
                  onClick={() => {
                    toast({ title: "Resgatado com Conhecimento 💎", description: selected.title });
                    setSelected(null);
                  }}
                >
                  {selected.priceKnowledge} 💎
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
