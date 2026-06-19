/**
 * AI Provider abstraction.
 *
 * This isolates the rest of the app from the concrete AI vendor. Today it
 * returns rich mocked responses (DEMO MODE). To go live, implement
 * `liveCompletion` using the OpenAI or Anthropic SDK and flip `isLiveMode()`.
 *
 * Architecture is intentionally provider-agnostic: swap the implementation
 * without touching any UI component.
 */
import type { CompanyProfile } from "@/types";

export type AIProvider = "demo" | "openai" | "anthropic";

export function activeProvider(): AIProvider {
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.OPENAI_API_KEY) return "openai";
  return "demo";
}

export function isLiveMode() {
  return activeProvider() !== "demo";
}

interface CompletionInput {
  message: string;
  company?: Partial<CompanyProfile>;
}

/** Public entry point used by the UI. Always safe to call. */
export async function getCompletion(input: CompletionInput): Promise<string> {
  // When real keys exist, route to the live provider.
  // if (isLiveMode()) return liveCompletion(input);
  return demoCompletion(input);
}

function demoCompletion({ message, company }: CompletionInput): Promise<string> {
  const name = company?.companyName ?? "a tua empresa";
  const sector = company?.sector ?? "o teu setor";
  const lower = message.toLowerCase();

  let body: string;

  if (lower.includes("marketing")) {
    body = `Aqui está um plano de marketing de 90 dias para **${name}**:

**Mês 1 — Fundação**
• Definir cliente ideal e proposta de valor única
• Otimizar perfis de redes sociais e website
• Criar calendário de conteúdos (3 publicações/semana)

**Mês 2 — Tração**
• Lançar primeira campanha de anúncios (orçamento teste 5€/dia)
• Começar email marketing com lead magnet
• Recolher provas sociais e testemunhos

**Mês 3 — Escala**
• Duplicar o que funciona, cortar o que não converte
• Parcerias com negócios complementares em ${sector}
• Medir CAC, taxa de conversão e LTV

Queres que detalhe o calendário de conteúdos da primeira semana?`;
  } else if (lower.includes("conteúdo") || lower.includes("instagram") || lower.includes("redes")) {
    body = `5 ideias de conteúdo prontas a publicar para **${name}**:

1. 🎬 **Bastidores** — mostra como um produto é feito
2. 💡 **Dica rápida** — resolve um problema do teu cliente em 30s
3. ⭐ **Testemunho** — partilha um caso de sucesso real
4. ❓ **Pergunta** — abre conversa nos stories ("qual preferes, A ou B?")
5. 📦 **Novidade** — antecipa um lançamento

Dica: publica às 18h-20h, quando o teu público em ${sector} está mais ativo.`;
  } else if (lower.includes("financ") || lower.includes("preço") || lower.includes("margem")) {
    body = `Vamos simplificar as finanças de **${name}**:

**1. Margem de contribuição** = Preço de venda − Custos variáveis
**2. Ponto de equilíbrio** = Custos fixos ÷ Margem de contribuição
**3. Regra prática:** guarda 10% de cada venda para impostos e reserva

Se me disseres o teu preço médio e custo por unidade, calculo a margem real contigo.`;
  } else if (lower.includes("email")) {
    body = `Sequência de 3 emails de venda para **${name}**:

**Email 1 — Valor**
Assunto: "Um erro que custa caro em ${sector}"
→ Educa, identifica o problema, sem vender.

**Email 2 — Prova**
Assunto: "Como a [Cliente] resolveu isto"
→ Caso de sucesso + resultado concreto.

**Email 3 — Oferta**
Assunto: "Última oportunidade 👀"
→ Chamada à ação clara com escassez real.

Queres que escreva o texto completo do primeiro email?`;
  } else if (lower.includes("analis") || lower.includes("diagnóstico") || lower.includes("negócio")) {
    body = `Diagnóstico rápido de **${name}** (${sector}):

**✅ Pontos fortes**
• Nicho bem definido com diferenciação
• Relação próxima com clientes

**⚠️ Oportunidades**
• Automatizar tarefas repetitivas (poupa ~5h/semana)
• Estruturar funil de captação de leads
• Criar oferta recorrente para receita previsível

**🎯 Próximo passo recomendado**
Começa pelo curso "IA para Pequenos Negócios" e ativa 1 automação esta semana.`;
  } else {
    body = `Ótima pergunta! Com base no perfil de **${name}** (${sector}), aqui está a minha sugestão:

Foca-te em **uma** alavanca de cada vez. Para a maioria das PMEs, a ordem que recomendo é:
1. Clareza na oferta → 2. Captação de clientes → 3. Automação → 4. Escala.

Diz-me em qual destas fases estás e dou-te um plano concreto e acionável. 🚀`;
  }

  const prefix = `_(Modo demo — respostas geradas localmente. Liga uma chave OPENAI_API_KEY ou ANTHROPIC_API_KEY para ativar IA real.)_\n\n`;

  // Simulate latency for realistic UX.
  return new Promise((resolve) => setTimeout(() => resolve(prefix + body), 650));
}

export const quickPrompts = [
  "Dá-me 5 ideias de conteúdo para esta semana",
  "Como aumento as minhas vendas?",
  "Cria um plano de marketing de 90 dias",
  "Ajuda-me a definir preços",
  "Escreve um email para reativar clientes",
];
