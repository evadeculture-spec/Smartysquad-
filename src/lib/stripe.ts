/**
 * Stripe billing service (scaffolding).
 *
 * DEMO MODE returns a mock checkout result so the UI is fully clickable
 * without real keys. To go live:
 *  1. Fill STRIPE_SECRET_KEY, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
 *     STRIPE_PRICE_ID_PRO and STRIPE_WEBHOOK_SECRET in your environment.
 *  2. Implement `createCheckoutSession` with the `stripe` SDK.
 *  3. Add a webhook route at /api/stripe/webhook.
 */

export interface Plan {
  id: string;
  name: string;
  priceEur: number;
  interval: "mês" | "ano";
  trialDays: number;
  highlight?: boolean;
  features: string[];
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Explorador",
    priceEur: 0,
    interval: "mês",
    trialDays: 0,
    features: [
      "Acesso a 2 cursos introdutórios",
      "Smarty AI (5 mensagens/dia)",
      "Comunidade (leitura)",
      "Perfil de empresa",
    ],
  },
  {
    id: "pro",
    name: "SmartySquad Pro",
    priceEur: 19.99,
    interval: "mês",
    trialDays: 3,
    highlight: true,
    features: [
      "Todos os cursos e micro-learning",
      "Smarty AI ilimitada",
      "Marketplace e ferramentas",
      "Comunidade completa + eventos",
      "Gamificação e Conhecimento",
      "Outsourcing e especialistas",
      "Certificados",
    ],
  },
  {
    id: "business",
    name: "Business",
    priceEur: 49.99,
    interval: "mês",
    trialDays: 3,
    features: [
      "Tudo do Pro",
      "Até 5 membros de equipa",
      "Analytics avançado",
      "Mentorias prioritárias",
      "Gestor de conta dedicado",
    ],
  },
];

export function isStripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_PRICE_ID_PRO);
}

export interface CheckoutResult {
  ok: boolean;
  demo: boolean;
  message: string;
}

/** Mock checkout — replace with a real Stripe Checkout Session in production. */
export async function startCheckout(planId: string): Promise<CheckoutResult> {
  return {
    ok: true,
    demo: !isStripeConfigured(),
    message: isStripeConfigured()
      ? `A redirecionar para o checkout do plano ${planId}...`
      : `Checkout em modo demo para o plano "${planId}". Configura as chaves do Stripe para ativar pagamentos reais.`,
  };
}
