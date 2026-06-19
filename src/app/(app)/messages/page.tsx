"use client";

import * as React from "react";
import { Send, Bot, Paperclip, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { conversations, messagesByConversation } from "@/lib/mock-data";
import type { Message } from "@/types";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
  const [activeId, setActiveId] = React.useState(conversations[1].id);
  const [showThread, setShowThread] = React.useState(false);
  const [store, setStore] = React.useState<Record<string, Message[]>>(messagesByConversation);
  const [draft, setDraft] = React.useState("");
  const { toast } = useToast();

  const active = conversations.find((c) => c.id === activeId)!;
  const thread = store[activeId] ?? [];

  function send() {
    if (!draft.trim()) return;
    const msg: Message = {
      id: Date.now().toString(),
      from: "me",
      text: draft,
      time: new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" }),
    };
    setStore((s) => ({ ...s, [activeId]: [...(s[activeId] ?? []), msg] }));
    setDraft("");
    if (active.isAI) {
      setTimeout(() => {
        setStore((s) => ({
          ...s,
          [activeId]: [
            ...(s[activeId] ?? []),
            {
              id: Date.now() + "ai",
              from: "them",
              text: "Boa! Já estou a preparar isso para ti. Vê a página da Smarty AI para uma resposta completa. 🤖",
              time: "agora",
            },
          ],
        }));
      }, 700);
    }
  }

  return (
    <div>
      <PageHeader title="Mensagens" description="Conversa com especialistas, grupos e a Smarty AI." />

      <Card className="grid h-[68vh] min-h-[480px] grid-cols-1 overflow-hidden sm:grid-cols-[280px_1fr]">
        {/* Conversation list */}
        <div className={cn("flex flex-col border-r border-border", showThread && "hidden sm:flex")}>
          <div className="border-b border-border p-3">
            <p className="text-sm font-semibold">Conversas</p>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setActiveId(c.id);
                  setShowThread(true);
                }}
                className={cn(
                  "flex w-full items-center gap-3 border-b border-border/50 p-3 text-left transition-colors hover:bg-muted/50",
                  activeId === c.id && "bg-muted/60",
                )}
              >
                <div className="relative">
                  {c.isAI ? (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white">
                      <Bot className="h-5 w-5" />
                    </span>
                  ) : (
                    <Avatar name={c.name} />
                  )}
                  {c.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-success" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{c.lastMessage}</p>
                </div>
                {c.unread > 0 && <Badge tone="primary">{c.unread}</Badge>}
              </button>
            ))}
          </div>
        </div>

        {/* Thread */}
        <div className={cn("flex flex-col", !showThread && "hidden sm:flex")}>
          <div className="flex items-center gap-3 border-b border-border p-3">
            <button className="sm:hidden" onClick={() => setShowThread(false)} aria-label="Voltar">
              <ArrowLeft className="h-5 w-5" />
            </button>
            {active.isAI ? (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white">
                <Bot className="h-4 w-4" />
              </span>
            ) : (
              <Avatar name={active.name} size={36} />
            )}
            <div>
              <p className="text-sm font-semibold">{active.name}</p>
              <p className="text-xs text-success">{active.online ? "● online" : "offline"}</p>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto scrollbar-thin p-4">
            {thread.map((m) => (
              <div key={m.id} className={cn("flex", m.from === "me" && "justify-end")}>
                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl px-3.5 py-2 text-sm",
                    m.from === "me"
                      ? "rounded-tr-sm bg-primary text-primary-foreground"
                      : "rounded-tl-sm bg-muted",
                  )}
                >
                  {m.text}
                  <span
                    className={cn(
                      "mt-1 block text-[10px]",
                      m.from === "me" ? "text-primary-foreground/70" : "text-muted-foreground",
                    )}
                  >
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
            {thread.length === 0 && (
              <p className="py-10 text-center text-sm text-muted-foreground">
                Sem mensagens ainda. Diz olá! 👋
              </p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2 border-t border-border p-3"
          >
            <button
              type="button"
              onClick={() => toast({ title: "Anexo (demo)" })}
              className="text-muted-foreground hover:text-foreground"
            >
              <Paperclip className="h-5 w-5" />
            </button>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Escreve uma mensagem..."
              className="flex-1 rounded-xl border border-input bg-background px-3.5 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" size="icon" disabled={!draft.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
