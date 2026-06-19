"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Search, Command, Menu } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useDemo } from "@/components/demo-provider";
import { navGroups } from "@/lib/nav";
import { notifications } from "@/lib/mock-data";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { user } = useDemo();
  const router = useRouter();
  const pathname = usePathname();
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const allItems = navGroups.flatMap((g) => g.items);
  const filtered = query
    ? allItems.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()))
    : allItems;

  const unread = notifications.filter((n) => !n.read).length;
  const current = allItems.find(
    (i) => pathname === i.href || pathname.startsWith(i.href + "/"),
  );

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen(true);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6">
      <button
        onClick={onMenu}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border lg:hidden"
        aria-label="Menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <h1 className="text-base font-semibold lg:text-lg">{current?.label ?? "SmartySquad"}</h1>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={() => setCmdOpen(true)}
          className="hidden items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted sm:flex"
        >
          <Search className="h-4 w-4" />
          <span>Pesquisar...</span>
          <kbd className="ml-2 flex items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-xs">
            <Command className="h-3 w-3" />K
          </kbd>
        </button>
        <ThemeToggle />
        <Link
          href="/notifications"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border transition-colors hover:bg-muted"
          aria-label="Notificações"
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
              {unread}
            </span>
          )}
        </Link>
        <Link href="/profile">
          <Avatar name={user.name} />
        </Link>
      </div>

      <Modal open={cmdOpen} onClose={() => setCmdOpen(false)} className="max-w-xl">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            placeholder="Pesquisar páginas, ferramentas..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="max-h-80 space-y-0.5 overflow-y-auto scrollbar-thin">
          {filtered.map((item) => (
            <button
              key={item.href}
              onClick={() => {
                setCmdOpen(false);
                setQuery("");
                router.push(item.href);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              {item.label}
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              Nada encontrado para “{query}”.
            </p>
          )}
        </div>
      </Modal>
    </header>
  );
}
