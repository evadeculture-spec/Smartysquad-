"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast({ title: "Bem-vindo de volta!", description: "A entrar na tua conta..." });
      router.push("/dashboard");
    }, 700);
  }

  return (
    <AuthShell title="Entrar na SmartySquad" subtitle="Continua de onde paraste.">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="email" type="email" placeholder="tu@empresa.pt" className="pl-9" required defaultValue="mariana@atelierluz.pt" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Palavra-passe</Label>
            <button type="button" className="text-xs text-primary hover:underline">
              Esqueceste-te?
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="password" type="password" placeholder="••••••••" className="pl-9" required defaultValue="demo1234" />
          </div>
        </div>
        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? "A entrar..." : "Entrar"} <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" /> ou <div className="h-px flex-1 bg-border" />
      </div>

      <Link href="/dashboard">
        <Button variant="outline" className="w-full" size="lg">
          Entrar em modo demo
        </Button>
      </Link>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Ainda não tens conta?{" "}
        <Link href="/signup" className="font-medium text-primary hover:underline">
          Criar conta grátis
        </Link>
      </p>
    </AuthShell>
  );
}
