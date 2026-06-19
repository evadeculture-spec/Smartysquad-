"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { navGroups } from "@/lib/nav";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useDemo } from "@/components/demo-provider";
import { cn, compact } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useDemo();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
      <div className="flex h-16 items-center px-5">
        <Logo href="/dashboard" />
      </div>
      <nav className="flex-1 space-y-5 overflow-y-auto scrollbar-thin px-3 py-2">
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="px-3 pb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <Badge tone="primary" className="px-1.5 py-0 text-[10px]">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href="/gamification"
          className="block rounded-xl bg-muted/60 p-3 transition-colors hover:bg-muted"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">Nível {user.level}</span>
            <span className="flex items-center gap-1 text-primary">
              <Sparkles className="h-3.5 w-3.5" /> {compact(user.knowledge)}
            </span>
          </div>
          <Progress value={(user.xp / user.xpToNext) * 100} className="mt-2" />
          <p className="mt-1.5 text-xs text-muted-foreground">
            {user.xp} / {user.xpToNext} XP
          </p>
        </Link>
      </div>
    </aside>
  );
}
