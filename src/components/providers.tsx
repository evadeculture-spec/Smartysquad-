"use client";

import { ThemeProvider } from "@/components/theme-provider";
import { DemoProvider } from "@/components/demo-provider";
import { ToastProvider } from "@/components/ui/toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <DemoProvider>
        <ToastProvider>{children}</ToastProvider>
      </DemoProvider>
    </ThemeProvider>
  );
}
