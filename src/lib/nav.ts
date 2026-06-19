import {
  LayoutDashboard,
  Bot,
  GraduationCap,
  Zap,
  Trophy,
  Wallet,
  ShoppingBag,
  Briefcase,
  Users,
  Calendar,
  MessageSquare,
  Building2,
  User,
  BarChart3,
  Shield,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    title: "Principal",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/ai", label: "Smarty AI", icon: Bot, badge: "IA" },
      { href: "/courses", label: "Cursos", icon: GraduationCap },
      { href: "/micro", label: "Micro-learning", icon: Zap },
    ],
  },
  {
    title: "Crescer",
    items: [
      { href: "/gamification", label: "Gamificação", icon: Trophy },
      { href: "/wallet", label: "Conhecimento", icon: Wallet },
      { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
      { href: "/outsourcing", label: "Outsourcing", icon: Briefcase },
    ],
  },
  {
    title: "Comunidade",
    items: [
      { href: "/community", label: "Comunidade", icon: Users },
      { href: "/events", label: "Eventos", icon: Calendar },
      { href: "/messages", label: "Mensagens", icon: MessageSquare },
    ],
  },
  {
    title: "Conta",
    items: [
      { href: "/company", label: "Empresa", icon: Building2 },
      { href: "/profile", label: "Perfil", icon: User },
      { href: "/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/admin", label: "Admin", icon: Shield },
      { href: "/pricing", label: "Plano", icon: CreditCard },
    ],
  },
];

// Items shown in the mobile bottom bar.
export const mobileNav: NavItem[] = [
  { href: "/dashboard", label: "Início", icon: LayoutDashboard },
  { href: "/courses", label: "Cursos", icon: GraduationCap },
  { href: "/ai", label: "IA", icon: Bot },
  { href: "/community", label: "Social", icon: Users },
  { href: "/profile", label: "Perfil", icon: User },
];
