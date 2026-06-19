"use client";

import * as React from "react";
import { Building2, Sparkles, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/page-header";
import { useDemo } from "@/components/demo-provider";
import { useToast } from "@/components/ui/toast";
import type { CompanyProfile, Sector } from "@/types";

const sectors: Sector[] = [
  "Comércio",
  "Serviços",
  "Tecnologia",
  "Restauração",
  "Saúde & Bem-estar",
  "Educação",
  "Construção",
  "Marketing & Criativo",
  "Outro",
];

const empty: CompanyProfile = {
  userName: "",
  companyName: "",
  sector: "Comércio",
  teamSize: "1 (só eu)",
  mainGoal: "Aumentar vendas",
  revenue: "",
  challenge: "",
};

export default function CompanyPage() {
  const { company, setCompany } = useDemo();
  const { toast } = useToast();
  const [form, setForm] = React.useState<CompanyProfile>(company ?? empty);

  function update<K extends keyof CompanyProfile>(key: K, value: CompanyProfile[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    setCompany(form);
    toast({ title: "Perfil da empresa guardado ✅", description: "A Smarty AI vai usar estes dados." });
  }

  return (
    <div>
      <PageHeader
        title="Perfil da empresa"
        description="Quanto mais souberes partilhar, mais personalizada será a tua experiência."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={save} className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Informação básica</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Nome da empresa</Label>
                <Input value={form.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="Atelier Luz" />
              </div>
              <div>
                <Label>NIF</Label>
                <Input value={form.nif ?? ""} onChange={(e) => update("nif", e.target.value)} placeholder="500 000 000" />
              </div>
              <div>
                <Label>Setor</Label>
                <Select value={form.sector} onChange={(e) => update("sector", e.target.value as Sector)}>
                  {sectors.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </div>
              <div>
                <Label>Nº de colaboradores</Label>
                <Select value={form.teamSize} onChange={(e) => update("teamSize", e.target.value)}>
                  {["1 (só eu)", "2-5", "6-10", "11-50", "50+"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </div>
              <div>
                <Label>Faturação anual</Label>
                <Select value={form.revenue} onChange={(e) => update("revenue", e.target.value)}>
                  <option value="">Prefiro não dizer</option>
                  {["< 25.000€", "25.000€ - 100.000€", "100.000€ - 500.000€", "> 500.000€"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </div>
              <div>
                <Label>Website</Label>
                <Input value={form.website ?? ""} onChange={(e) => update("website", e.target.value)} placeholder="https://..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Estratégia & mercado</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Produtos</Label>
                <Input value={form.products ?? ""} onChange={(e) => update("products", e.target.value)} placeholder="Ex.: Peças de decoração" />
              </div>
              <div>
                <Label>Serviços</Label>
                <Input value={form.services ?? ""} onChange={(e) => update("services", e.target.value)} placeholder="Ex.: Consultoria de interiores" />
              </div>
              <div>
                <Label>Público-alvo</Label>
                <Input value={form.audience ?? ""} onChange={(e) => update("audience", e.target.value)} placeholder="Ex.: Famílias urbanas 30-50" />
              </div>
              <div>
                <Label>Mercados</Label>
                <Input value={form.markets ?? ""} onChange={(e) => update("markets", e.target.value)} placeholder="Ex.: Portugal, Espanha" />
              </div>
              <div className="sm:col-span-2">
                <Label>Redes sociais</Label>
                <Input value={form.socials ?? ""} onChange={(e) => update("socials", e.target.value)} placeholder="@oteunegocio" />
              </div>
              <div className="sm:col-span-2">
                <Label>Maior desafio atual</Label>
                <Textarea value={form.challenge} onChange={(e) => update("challenge", e.target.value)} placeholder="Ex.: Atrair clientes de forma consistente" />
              </div>
            </CardContent>
          </Card>

          <Button type="submit" size="lg">
            <Save className="h-4 w-4" /> Guardar alterações
          </Button>
        </form>

        <div className="space-y-6">
          <Card className="overflow-hidden border-none bg-gradient-to-br from-primary to-accent text-white">
            <CardContent>
              <Building2 className="h-8 w-8" />
              <h3 className="mt-3 text-lg font-bold">{form.companyName || "A tua empresa"}</h3>
              <p className="text-sm text-white/80">{form.sector}</p>
              <p className="mt-3 text-sm text-white/90">
                Objetivo: {form.mainGoal}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="py-5">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-4 w-4" />
                <p className="text-sm font-semibold">A IA usa estes dados</p>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                A Smarty AI personaliza planos, conteúdos e recomendações com base no perfil da tua
                empresa. Mantém-no atualizado para melhores resultados.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
