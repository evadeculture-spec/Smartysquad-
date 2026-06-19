"use client";

import * as React from "react";
import { demoUser } from "@/lib/mock-data";
import type { CompanyProfile, User } from "@/types";

interface DemoState {
  user: User;
  company: CompanyProfile | null;
  hasOnboarded: boolean;
  setCompany: (c: CompanyProfile) => void;
  addKnowledge: (amount: number) => void;
  addXp: (amount: number) => void;
  reset: () => void;
}

const KEY = "smartysquad-demo-v1";

const DemoContext = React.createContext<DemoState | null>(null);

export function useDemo() {
  const ctx = React.useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User>(demoUser);
  const [company, setCompanyState] = React.useState<CompanyProfile | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.company) setCompanyState(parsed.company);
        if (parsed.user) setUser((u) => ({ ...u, ...parsed.user }));
      }
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  const persist = React.useCallback((next: { user: User; company: CompanyProfile | null }) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const setCompany = React.useCallback(
    (c: CompanyProfile) => {
      setCompanyState(c);
      const nextUser = { ...user, name: c.userName || user.name };
      setUser(nextUser);
      persist({ user: nextUser, company: c });
    },
    [user, persist],
  );

  const addKnowledge = React.useCallback(
    (amount: number) => {
      setUser((u) => {
        const next = { ...u, knowledge: u.knowledge + amount };
        persist({ user: next, company });
        return next;
      });
    },
    [company, persist],
  );

  const addXp = React.useCallback(
    (amount: number) => {
      setUser((u) => {
        const next = { ...u, xp: u.xp + amount };
        persist({ user: next, company });
        return next;
      });
    },
    [company, persist],
  );

  const reset = React.useCallback(() => {
    localStorage.removeItem(KEY);
    setUser(demoUser);
    setCompanyState(null);
  }, []);

  const value: DemoState = {
    user,
    company,
    hasOnboarded: Boolean(company),
    setCompany,
    addKnowledge,
    addXp,
    reset,
  };

  // Avoid hydration mismatch flashes by rendering children only after load on client.
  return (
    <DemoContext.Provider value={value}>
      <div style={{ visibility: loaded ? "visible" : "visible" }}>{children}</div>
    </DemoContext.Provider>
  );
}
