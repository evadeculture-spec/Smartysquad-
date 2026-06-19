"use client";

import * as React from "react";
import { Check, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { plans, startCheckout, isStripeConfigured } from "@/lib/stripe";
import { eur } from "@/lib/utils";

export default function PricingPage() {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState<string | null>(null);

  async function checkout(planId: string) {
    setLoading(planId);
    const res = await startCheckout(planId);
    setLoading(null);
    toast({ title: res.demo ? "Checkout demo" : "A redirecionar...", description: res.message });
  }

  return (
    <div>
      <PageHeader
        title="Planos & Pagamentos"
        description="Escolhe o plano certo para o teu momento. Muda quando quiseres."
        action={
          <Badge tone={isStripeConfigured() ? "success" : "warning"}>
            {isStripeConfigured() ? "Stripe ativo" : "Stripe em modo demo"}
          </Badge>
        }
      />

      <Card className="mb-6 overflow-hidden border-none bg-gradient-to-br from-primary to-accent text-white">
        <CardContent className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div>
            <p className="flex items-center gap-2 text-sm text-white/90">
              <Sparkles className="h-4 w-4" /> O teu trial
            </p>
            <h3 className="mt-1 text-xl font-bold">Estás no trial gratuito — faltam 2 dias</h3>
            <p className="text-sm text-white/80">Ativa o Pro para manteres todo o acesso.</p>
          </div>
          <Button
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => checkout("pro")}
          >
            Ativar Pro
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <Card
            key={p.id}
            className={`relative flex flex-col p-6 ${p.highlight ? "border-primary shadow-glow" : ""}`}
          >
            {p.highlight && (
              <Badge tone="primary" className="absolute -top-3 left-1/2 -translate-x-1/2">
                Mais popular
              </Badge>
            )}
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <div className="mt-3 flex items-end gap-1">
              <span className="text-4xl font-bold">{eur(p.priceEur)}</span>
              <span className="mb-1 text-sm text-muted-foreground">/{p.interval}</span>
            </div>
            {p.trialDays > 0 && <p className="mt-1 text-sm text-primary">{p.trialDays} dias grátis</p>}
            <ul className="mt-6 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>
            <Button
              variant={p.highlight ? "primary" : "outline"}
              className="mt-6"
              disabled={loading === p.id || p.priceEur === 0}
              onClick={() => checkout(p.id)}
            >
              {p.priceEur === 0
                ? "Plano atual"
                : loading === p.id
                  ? "A processar..."
                  : "Escolher plano"}
            </Button>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardContent className="py-5">
          <p className="text-sm font-semibold">Integração de pagamentos</p>
          <p className="mt-2 text-sm text-muted-foreground">
            A camada de pagamentos está preparada para o Stripe. Define as variáveis{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">STRIPE_SECRET_KEY</code>,{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">STRIPE_PRICE_ID_PRO</code> e{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
            </code>{" "}
            para ativar checkout real. Sem elas, o checkout corre em modo demo.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
