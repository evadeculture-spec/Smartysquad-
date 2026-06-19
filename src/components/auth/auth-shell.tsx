import Link from "next/link";
import { Logo } from "@/components/logo";
import { Check } from "lucide-react";

const perks = [
  "Acesso à Smarty AI e a todos os cursos",
  "Comunidade de empreendedores",
  "Marketplace de templates e serviços",
  "3 dias grátis, sem cartão",
];

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-4 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-sm">
          <Logo className="mb-10" />
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary via-fuchsia-600 to-accent lg:block">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
        <div className="relative flex h-full flex-col justify-center px-12 text-white">
          <blockquote className="text-2xl font-semibold leading-snug">
            “A SmartySquad deu-me clareza. Hoje sei exatamente onde focar a minha energia para
            crescer.”
          </blockquote>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 font-semibold">
              MC
            </div>
            <div>
              <p className="font-medium">Mariana Costa</p>
              <p className="text-sm text-white/70">Fundadora, Atelier Luz</p>
            </div>
          </div>
          <ul className="mt-10 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white/90">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-12 text-sm text-white/70">
            Já tens conta?{" "}
            <Link href="/login" className="font-medium text-white underline">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
