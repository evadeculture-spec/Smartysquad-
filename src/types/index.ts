export type Sector =
  | "Comércio"
  | "Serviços"
  | "Tecnologia"
  | "Restauração"
  | "Saúde & Bem-estar"
  | "Educação"
  | "Construção"
  | "Marketing & Criativo"
  | "Outro";

export interface CompanyProfile {
  userName: string;
  companyName: string;
  nif?: string;
  sector: Sector;
  teamSize: string;
  mainGoal: string;
  revenue: string;
  website?: string;
  socials?: string;
  challenge: string;
  products?: string;
  services?: string;
  audience?: string;
  markets?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member";
  bio: string;
  level: number;
  xp: number;
  xpToNext: number;
  streak: number;
  knowledge: number; // internal token balance
  badges: string[];
}

export type CourseCategory =
  | "Marketing"
  | "Vendas"
  | "Finanças"
  | "Gestão"
  | "Automação"
  | "Inteligência Artificial"
  | "Branding"
  | "Redes Sociais"
  | "Produtividade"
  | "Legal & Operações";

export type CourseLevel = "Iniciante" | "Intermédio" | "Avançado";

export interface Lesson {
  id: string;
  title: string;
  duration: number; // minutes
  type: "video" | "text" | "quiz";
  completed: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  durationHours: number;
  lessons: number;
  rating: number;
  students: number;
  progress: number; // 0-100
  favorite: boolean;
  certificate: boolean;
  cover: string; // tailwind gradient
  instructor: string;
  modules: Module[];
}

export interface MicroLesson {
  id: string;
  title: string;
  minutes: 5 | 10 | 15;
  category: CourseCategory;
  done: boolean;
  emoji: string;
}

export interface Mission {
  id: string;
  title: string;
  reward: number; // knowledge
  xp: number;
  done: boolean;
  icon: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  earned: boolean;
  icon: string;
  tier: "bronze" | "prata" | "ouro" | "platina";
}

export interface RankingEntry {
  rank: number;
  name: string;
  xp: number;
  isYou?: boolean;
}

export interface KnowledgeTx {
  id: string;
  label: string;
  amount: number; // +earn / -spend
  date: string;
  type: "earn" | "spend";
}

export type ProductType =
  | "Template"
  | "Prompt"
  | "Automação"
  | "Curso"
  | "Mentoria"
  | "Consultoria"
  | "Documento"
  | "Ferramenta"
  | "Serviço";

export interface MarketplaceItem {
  id: string;
  title: string;
  type: ProductType;
  description: string;
  priceEur?: number;
  priceKnowledge?: number;
  rating: number;
  reviews: number;
  seller: string;
  cover: string;
  featured?: boolean;
}

export interface OutsourcingProject {
  id: string;
  title: string;
  category: string;
  budget: string;
  proposals: number;
  status: "Aberto" | "Em curso" | "Concluído";
  postedBy: string;
  date: string;
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  rating: number;
  rate: string;
  skills: string[];
  available: boolean;
}

export interface Post {
  id: string;
  author: string;
  role: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  group: string;
  liked?: boolean;
}

export interface Event {
  id: string;
  title: string;
  type: "Workshop" | "Masterclass" | "Online" | "Presencial";
  date: string;
  time: string;
  host: string;
  attendees: number;
  registered: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isAI?: boolean;
}

export interface Message {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: "course" | "community" | "billing" | "ai" | "system";
}

export interface AICategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  prompt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}
