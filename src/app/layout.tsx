import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "SmartySquad";

export const metadata: Metadata = {
  title: {
    default: `${appName} — O sistema operativo do pequeno empresário`,
    template: `%s · ${appName}`,
  },
  description:
    "Formação, IA, comunidade, marketplace e ferramentas de crescimento, tudo num só lugar. 3 dias grátis, depois 19,99€/mês.",
  keywords: ["SaaS", "PME", "formação", "IA", "empreendedorismo", "Portugal"],
  authors: [{ name: "SmartySquad" }],
  openGraph: {
    title: `${appName} — O sistema operativo do pequeno empresário`,
    description:
      "Formação, IA, comunidade, marketplace e ferramentas de crescimento, tudo num só lugar.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#7c3aed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
