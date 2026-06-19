"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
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

const goals = [
  "Atrair mais clientes",
  "Aumentar vendas",
  "Organizar o negócio",
  "Aprender marketing/IA",
  "Poupar tempo com automação",
  "Lançar um novo produto",
];

const steps = ["Sobre ti", "A empresa", "Objetivos", "Detalhes"];

export default function OnboardingPage() {
  const router = useRouter();
  const { setCompany, addXp } = useDemo();
  const { toast } = useToast();
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState<CompanyProfile>({
    userName: "",
    companyName: "",
    sector: "Comércio",
    teamSize: "1 (só eu)",
    mainGoal: goals[0],
    revenue: "",
    website: "",
    socials: "",
    challenge: "",
  });

  function update<K extends keyof CompanyProfile>(key: K, value: CompanyProfile[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function next() {
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    } else {
      setCompany(form);
      addXp(150);
      toast({ title: "Perfil criado! +150 XP 🎉", description: "A personalizar a tua experiência..." });
      router.push("/dashboard");
    }
  }

  const canContinue =
    (step === 0 && form.userName.trim()) ||
    (step === 1 && form.companyName.trim()) ||
    step === 2 ||
    step === 3;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <Logo />
          <button
            onClick={() => router.push("/dashboard")}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Saltar
          </button>
        </div>

        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium">{steps[step]}</span>
            <span className="text-muted-foreground">
              Passo {step + 1} de {steps.length}
            </span>
          </div>
          <Progress value={((step + 1) / steps.length) * 100} />
        </div>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {step === 0 && (
                <>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Olá! Como te chamas?</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Vamos personalizar tudo a partir daqui.
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="userName">O teu nome</Label>
                    <Input
                      id="userName"
                      autoFocus
                      placeholder="Ex.: Mariana Costa"
                      value={form.userName}
                      onChange={(e) => update("userName", e.target.value)}
                    />
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Fala-nos da tua empresa</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      A Smarty AI usa isto para te dar conselhos relevantes.
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="companyName">Nome da empresa</Label>
                    <Input
                      id="companyName"
                      placeholder="Ex.: Atelier Luz"
                      value={form.companyName}
                      onChange={(e) => update("companyName", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="sector">Setor</Label>
                    <Select
                      id="sector"
                      value={form.sector}
                      onChange={(e) => update("sector", e.target.value as Sector)}
                    >
                      {sectors.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="teamSize">Número de colaboradores</Label>
                    <Select
                      id="teamSize"
                      value={form.teamSize}
                      onChange={(e) => update("teamSize", e.target.value)}
                    >
                      {["1 (só eu)", "2-5", "6-10", "11-50", "50+"].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </Select>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Qual é o teu objetivo principal?</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Escolhe o que mais te importa agora.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {goals.map((g) => (
                      <button
                        key={g}
                        onClick={() => update("mainGoal", g)}
                        className={`rounded-xl border p-4 text-left text-sm transition-all ${
                          form.mainGoal === g
                            ? "border-primary bg-primary/5 shadow-soft"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          {g}
                          {form.mainGoal === g && <Check className="h-4 w-4 text-primary" />}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div>
                    <Label htmlFor="revenue">Faturação aproximada (anual)</Label>
                    <Select
                      id="revenue"
                      value={form.revenue}
                      onChange={(e) => update("revenue", e.target.value)}
                    >
                      <option value="">Prefiro não dizer</option>
                      {["< 25.000€", "25.000€ - 100.000€", "100.000€ - 500.000€", "> 500.000€"].map(
                        (s) => (
                          <option key={s}>{s}</option>
                        ),
                      )}
                    </Select>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Últimos detalhes</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Tudo opcional — mas ajuda a IA a conhecer-te melhor.
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      placeholder="https://..."
                      value={form.website}
                      onChange={(e) => update("website", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="socials">Redes sociais</Label>
                    <Input
                      id="socials"
                      placeholder="@oteunegocio"
                      value={form.socials}
                      onChange={(e) => update("socials", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="challenge">Qual é o teu maior desafio atual?</Label>
                    <Textarea
                      id="challenge"
                      placeholder="Ex.: Atrair clientes de forma consistente..."
                      value={form.challenge}
                      onChange={(e) => update("challenge", e.target.value)}
                    />
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            <ArrowLeft className="h-4 w-4" /> Anterior
          </Button>
          <Button onClick={next} disabled={!canContinue}>
            {step === steps.length - 1 ? "Concluir" : "Continuar"} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
