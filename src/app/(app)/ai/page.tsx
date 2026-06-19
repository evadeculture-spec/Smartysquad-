"use client";

import * as React from "react";
import { Bot, Send, Sparkles, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { useDemo } from "@/components/demo-provider";
import { getCompletion, quickPrompts, isLiveMode } from "@/lib/ai-provider";
import { aiCategories } from "@/lib/mock-data";
import type { ChatMessage } from "@/types";

export default function AIPage() {
  const { company, addXp } = useDemo();
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: "init",
      role: "assistant",
      content:
        "Olá! Sou a **Smarty AI**, o teu mentor de negócio 🤖\n\nPosso ajudar-te com marketing, vendas, finanças, conteúdos e muito mais. Escolhe uma ação rápida abaixo ou escreve a tua pergunta.",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: "user", content: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    const reply = await getCompletion({ message: trimmed, company: company ?? undefined });
    setMessages((m) => [...m, { id: Date.now() + "r", role: "assistant", content: reply }]);
    setLoading(false);
    addXp(15);
  }

  return (
    <div>
      <PageHeader
        title="Smarty AI"
        description="O teu consultor de IA, disponível 24/7."
        action={
          <Badge tone={isLiveMode() ? "success" : "warning"}>
            {isLiveMode() ? "● IA ao vivo" : "● Modo demo"}
          </Badge>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Categories */}
        <div className="order-2 space-y-4 lg:order-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">O que queres criar?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              {aiCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => send(cat.prompt)}
                  className="flex w-full items-start gap-3 rounded-xl border border-border p-3 text-left transition-colors hover:bg-muted/60"
                >
                  <span className="text-lg">{cat.icon}</span>
                  <div>
                    <p className="text-sm font-medium">{cat.title}</p>
                    <p className="text-xs text-muted-foreground">{cat.description}</p>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Chat */}
        <div className="order-1 lg:order-2 lg:col-span-2">
          <Card className="flex h-[70vh] min-h-[520px] flex-col">
            <div className="flex items-center gap-3 border-b border-border p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">Smarty AI</p>
                <p className="text-xs text-success">● online</p>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto scrollbar-thin p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      m.role === "user"
                        ? "bg-muted"
                        : "bg-gradient-to-br from-primary to-accent text-white"
                    }`}
                  >
                    {m.role === "user" ? (
                      <UserIcon className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm ${
                      m.role === "user"
                        ? "rounded-tr-sm bg-primary text-primary-foreground"
                        : "rounded-tl-sm bg-muted"
                    }`}
                  >
                    {renderMarkdown(m.content)}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-muted px-4 py-3">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick prompts */}
            <div className="flex gap-2 overflow-x-auto scrollbar-thin border-t border-border px-4 py-2">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="flex shrink-0 items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs transition-colors hover:bg-muted"
                >
                  <Sparkles className="h-3 w-3 text-primary" /> {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escreve a tua pergunta..."
                className="flex-1 rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button type="submit" size="icon" disabled={loading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Minimal markdown rendering for **bold** within plain text.
function renderMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}
