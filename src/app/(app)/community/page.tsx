"use client";

import * as React from "react";
import { Heart, MessageCircle, Share2, Send, TrendingUp, Hash } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/page-header";
import { useToast } from "@/components/ui/toast";
import { useDemo } from "@/components/demo-provider";
import { posts } from "@/lib/mock-data";
import type { Post } from "@/types";

const groups = ["Marketing Digital", "Finanças", "Branding & Design", "Automação", "Vendas", "IA"];

export default function CommunityPage() {
  const { user } = useDemo();
  const { toast } = useToast();
  const [feed, setFeed] = React.useState<Post[]>(posts);
  const [draft, setDraft] = React.useState("");

  function toggleLike(id: string) {
    setFeed((f) =>
      f.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    );
  }

  function publish() {
    if (!draft.trim()) return;
    const newPost: Post = {
      id: Date.now().toString(),
      author: user.name,
      role: "Empreendedor",
      time: "agora",
      content: draft,
      likes: 0,
      comments: 0,
      group: "Geral",
    };
    setFeed((f) => [newPost, ...f]);
    setDraft("");
    toast({ title: "Publicado! 🎉", description: "A tua publicação está no feed." });
  }

  return (
    <div>
      <PageHeader
        title="Comunidade"
        description="Liga-te a outros empreendedores. Partilha, pergunta e cresce em conjunto."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardContent>
              <div className="flex gap-3">
                <Avatar name={user.name} />
                <div className="flex-1">
                  <Textarea
                    placeholder="Partilha algo com a comunidade..."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <div className="mt-2 flex justify-end">
                    <Button size="sm" onClick={publish} disabled={!draft.trim()}>
                      <Send className="h-4 w-4" /> Publicar
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {feed.map((p) => (
            <Card key={p.id}>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar name={p.author} />
                  <div className="flex-1">
                    <p className="font-medium">{p.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.role} · {p.time}
                    </p>
                  </div>
                  <Badge tone="muted">
                    <Hash className="h-3 w-3" /> {p.group}
                  </Badge>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm">{p.content}</p>
                <div className="mt-4 flex items-center gap-1 border-t border-border pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleLike(p.id)}
                    className={p.liked ? "text-danger" : ""}
                  >
                    <Heart className={p.liked ? "h-4 w-4 fill-danger" : "h-4 w-4"} /> {p.likes}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast({ title: "Comentários (demo)" })}
                  >
                    <MessageCircle className="h-4 w-4" /> {p.comments}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast({ title: "Partilhado (demo)" })}
                  >
                    <Share2 className="h-4 w-4" /> Partilhar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Grupos populares</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              {groups.map((g) => (
                <button
                  key={g}
                  onClick={() => toast({ title: `Entraste no grupo ${g} (demo)` })}
                  className="flex w-full items-center justify-between rounded-xl border border-border p-3 text-left text-sm transition-colors hover:bg-muted"
                >
                  <span className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-muted-foreground" /> {g}
                  </span>
                  <Badge tone="muted">{Math.floor(Math.random() * 900 + 100)}</Badge>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Especialistas a seguir</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {["João Mendes", "Sofia Marques", "Rita Ferreira"].map((name) => (
                <div key={name} className="flex items-center gap-3">
                  <Avatar name={name} size={36} />
                  <span className="flex-1 text-sm font-medium">{name}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast({ title: `A seguir ${name} (demo)` })}
                  >
                    Seguir
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
