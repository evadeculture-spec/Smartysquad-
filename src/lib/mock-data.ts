import type {
  AICategory,
  Badge,
  Conversation,
  Course,
  Event,
  KnowledgeTx,
  MarketplaceItem,
  Message,
  MicroLesson,
  Mission,
  Notification,
  OutsourcingProject,
  Post,
  RankingEntry,
  Specialist,
  User,
} from "@/types";

export const demoUser: User = {
  id: "u_1",
  name: "Mariana Costa",
  email: "mariana@atelierluz.pt",
  role: "owner",
  bio: "Fundadora do Atelier Luz. A construir uma marca de decoração sustentável feita em Portugal.",
  level: 7,
  xp: 2840,
  xpToNext: 3200,
  streak: 12,
  knowledge: 1450,
  badges: ["b1", "b2", "b3", "b5"],
};

export const courses: Course[] = [
  {
    id: "ia-pequenos-negocios",
    title: "IA para Pequenos Negócios",
    description:
      "Aprende a usar inteligência artificial no dia-a-dia da tua empresa: atendimento, conteúdo, análise e automação — sem precisares de saber programar.",
    category: "Inteligência Artificial",
    level: "Iniciante",
    durationHours: 3.5,
    lessons: 18,
    rating: 4.9,
    students: 1284,
    progress: 65,
    favorite: true,
    certificate: true,
    cover: "from-violet-500 to-fuchsia-500",
    instructor: "João Mendes",
    modules: [
      {
        id: "m1",
        title: "Fundamentos de IA para negócios",
        lessons: [
          { id: "l1", title: "O que a IA pode (e não pode) fazer", duration: 8, type: "video", completed: true },
          { id: "l2", title: "Casos reais em PMEs portuguesas", duration: 12, type: "video", completed: true },
          { id: "l3", title: "Quiz: conceitos-chave", duration: 5, type: "quiz", completed: true },
        ],
      },
      {
        id: "m2",
        title: "IA no atendimento e conteúdo",
        lessons: [
          { id: "l4", title: "Criar respostas automáticas com qualidade", duration: 10, type: "video", completed: true },
          { id: "l5", title: "Gerar conteúdo de redes sociais", duration: 14, type: "video", completed: false },
          { id: "l6", title: "Templates de prompts prontos", duration: 6, type: "text", completed: false },
        ],
      },
      {
        id: "m3",
        title: "Automação e análise",
        lessons: [
          { id: "l7", title: "Automatizar tarefas repetitivas", duration: 11, type: "video", completed: false },
          { id: "l8", title: "Analisar dados de vendas com IA", duration: 13, type: "video", completed: false },
        ],
      },
    ],
  },
  {
    id: "marketing-7-dias",
    title: "Marketing Digital em 7 Dias",
    description:
      "Um plano prático de uma semana para colocar o teu marketing a funcionar: posicionamento, conteúdo, anúncios e métricas que interessam.",
    category: "Marketing",
    level: "Iniciante",
    durationHours: 4,
    lessons: 21,
    rating: 4.8,
    students: 2310,
    progress: 30,
    favorite: false,
    certificate: true,
    cover: "from-sky-500 to-cyan-400",
    instructor: "Rita Ferreira",
    modules: [
      {
        id: "m1",
        title: "Dias 1-3: Fundação",
        lessons: [
          { id: "l1", title: "Definir o teu cliente ideal", duration: 9, type: "video", completed: true },
          { id: "l2", title: "Proposta de valor irresistível", duration: 11, type: "video", completed: true },
          { id: "l3", title: "Plano de conteúdos semanal", duration: 8, type: "text", completed: false },
        ],
      },
      {
        id: "m2",
        title: "Dias 4-7: Execução",
        lessons: [
          { id: "l4", title: "Primeira campanha de anúncios", duration: 15, type: "video", completed: false },
          { id: "l5", title: "Métricas que realmente importam", duration: 10, type: "video", completed: false },
        ],
      },
    ],
  },
  {
    id: "marca-memoravel",
    title: "Como Criar uma Marca Memorável",
    description:
      "Constrói uma identidade que as pessoas reconhecem e em que confiam — do nome ao tom de voz, do logótipo à experiência.",
    category: "Branding",
    level: "Intermédio",
    durationHours: 3,
    lessons: 15,
    rating: 4.7,
    students: 987,
    progress: 0,
    favorite: true,
    certificate: true,
    cover: "from-rose-500 to-orange-400",
    instructor: "Tomás Alves",
    modules: [
      {
        id: "m1",
        title: "Identidade",
        lessons: [
          { id: "l1", title: "Os pilares de uma marca forte", duration: 10, type: "video", completed: false },
          { id: "l2", title: "Encontrar o teu tom de voz", duration: 12, type: "video", completed: false },
        ],
      },
    ],
  },
  {
    id: "financas-simples",
    title: "Finanças Simples para Empresários",
    description:
      "Domina os números do teu negócio sem stress: tesouraria, margens, preços e decisões com base em dados.",
    category: "Finanças",
    level: "Iniciante",
    durationHours: 2.5,
    lessons: 12,
    rating: 4.9,
    students: 1543,
    progress: 100,
    favorite: false,
    certificate: true,
    cover: "from-emerald-500 to-teal-400",
    instructor: "Sofia Marques",
    modules: [
      {
        id: "m1",
        title: "Os essenciais",
        lessons: [
          { id: "l1", title: "Tesouraria descomplicada", duration: 9, type: "video", completed: true },
          { id: "l2", title: "Como definir preços", duration: 11, type: "video", completed: true },
        ],
      },
    ],
  },
  {
    id: "automatizacoes-poupar-tempo",
    title: "Automatizações para Poupar Tempo",
    description:
      "Liga as tuas ferramentas e elimina trabalho manual: emails, faturas, agendamentos e relatórios em piloto automático.",
    category: "Automação",
    level: "Intermédio",
    durationHours: 3.5,
    lessons: 16,
    rating: 4.8,
    students: 856,
    progress: 12,
    favorite: false,
    certificate: true,
    cover: "from-indigo-500 to-violet-500",
    instructor: "Pedro Nunes",
    modules: [
      {
        id: "m1",
        title: "Primeiros automatismos",
        lessons: [
          { id: "l1", title: "Mapear o que automatizar", duration: 8, type: "video", completed: true },
          { id: "l2", title: "Conectar apps sem código", duration: 14, type: "video", completed: false },
        ],
      },
    ],
  },
  {
    id: "vendas-sem-pressao",
    title: "Vendas sem Pressão",
    description:
      "Vende com autenticidade e fecha mais negócios sem técnicas agressivas. Confiança, escuta e processo.",
    category: "Vendas",
    level: "Iniciante",
    durationHours: 2.5,
    lessons: 13,
    rating: 4.9,
    students: 1198,
    progress: 0,
    favorite: false,
    certificate: true,
    cover: "from-amber-500 to-yellow-400",
    instructor: "Carla Pinto",
    modules: [
      {
        id: "m1",
        title: "O processo de venda",
        lessons: [
          { id: "l1", title: "Da escuta ao fecho", duration: 10, type: "video", completed: false },
        ],
      },
    ],
  },
  {
    id: "redes-sociais-que-vendem",
    title: "Redes Sociais que Vendem",
    description:
      "Transforma seguidores em clientes com uma estratégia de conteúdo que combina valor, consistência e conversão.",
    category: "Redes Sociais",
    level: "Intermédio",
    durationHours: 3,
    lessons: 17,
    rating: 4.7,
    students: 1765,
    progress: 0,
    favorite: false,
    certificate: true,
    cover: "from-pink-500 to-rose-400",
    instructor: "Rita Ferreira",
    modules: [
      {
        id: "m1",
        title: "Estratégia de conteúdo",
        lessons: [
          { id: "l1", title: "O funil de conteúdo", duration: 12, type: "video", completed: false },
        ],
      },
    ],
  },
  {
    id: "produtividade-donos-negocio",
    title: "Produtividade para Donos de Negócio",
    description:
      "Recupera o controlo do teu tempo: prioridades, delegação, foco e sistemas que trabalham por ti.",
    category: "Produtividade",
    level: "Iniciante",
    durationHours: 2,
    lessons: 11,
    rating: 4.8,
    students: 1320,
    progress: 0,
    favorite: false,
    certificate: true,
    cover: "from-teal-500 to-emerald-400",
    instructor: "Pedro Nunes",
    modules: [
      {
        id: "m1",
        title: "Sistemas de foco",
        lessons: [
          { id: "l1", title: "A matriz de prioridades", duration: 9, type: "video", completed: false },
        ],
      },
    ],
  },
];

export const microLessons: MicroLesson[] = [
  { id: "ml1", title: "Escrever um email de venda em 5 min", minutes: 5, category: "Vendas", done: true, emoji: "✉️" },
  { id: "ml2", title: "3 prompts de IA para hoje", minutes: 5, category: "Inteligência Artificial", done: true, emoji: "🤖" },
  { id: "ml3", title: "Calcular a tua margem real", minutes: 10, category: "Finanças", done: false, emoji: "📊" },
  { id: "ml4", title: "Plano de 1 post viral", minutes: 10, category: "Redes Sociais", done: false, emoji: "🚀" },
  { id: "ml5", title: "Automatizar a fatura recorrente", minutes: 15, category: "Automação", done: false, emoji: "⚙️" },
  { id: "ml6", title: "Definir o objetivo da semana", minutes: 5, category: "Produtividade", done: false, emoji: "🎯" },
];

export const missions: Mission[] = [
  { id: "ms1", title: "Faz login diário", reward: 20, xp: 50, done: true, icon: "🔥" },
  { id: "ms2", title: "Completa 1 micro-lição", reward: 30, xp: 80, done: true, icon: "⚡" },
  { id: "ms3", title: "Pergunta algo à Smarty AI", reward: 25, xp: 60, done: false, icon: "🤖" },
  { id: "ms4", title: "Avança 10% num curso", reward: 40, xp: 100, done: false, icon: "📚" },
  { id: "ms5", title: "Participa na comunidade", reward: 35, xp: 70, done: false, icon: "💬" },
];

export const badges: Badge[] = [
  { id: "b1", name: "Primeiros Passos", description: "Completaste o onboarding", earned: true, icon: "🌱", tier: "bronze" },
  { id: "b2", name: "Sequência de 7", description: "7 dias seguidos na plataforma", earned: true, icon: "🔥", tier: "prata" },
  { id: "b3", name: "Curioso", description: "Fizeste 10 perguntas à IA", earned: true, icon: "🤖", tier: "bronze" },
  { id: "b4", name: "Maratonista", description: "Completaste 5 cursos", earned: false, icon: "🏃", tier: "ouro" },
  { id: "b5", name: "Mente Brilhante", description: "1000 Conhecimento acumulado", earned: true, icon: "💎", tier: "ouro" },
  { id: "b6", name: "Mentor", description: "Ajudaste 10 pessoas na comunidade", earned: false, icon: "🧠", tier: "platina" },
];

export const ranking: RankingEntry[] = [
  { rank: 1, name: "André Sousa", xp: 5120 },
  { rank: 2, name: "Beatriz Lima", xp: 4380 },
  { rank: 3, name: "Mariana Costa", xp: 2840, isYou: true },
  { rank: 4, name: "Hugo Vieira", xp: 2610 },
  { rank: 5, name: "Inês Carvalho", xp: 2240 },
  { rank: 6, name: "Diogo Ramos", xp: 1980 },
];

export const knowledgeTx: KnowledgeTx[] = [
  { id: "k1", label: "Login diário", amount: 20, date: "2026-06-19", type: "earn" },
  { id: "k2", label: "Micro-lição concluída", amount: 30, date: "2026-06-19", type: "earn" },
  { id: "k3", label: "Template: Plano de Marketing", amount: -120, date: "2026-06-18", type: "spend" },
  { id: "k4", label: "Curso concluído: Finanças Simples", amount: 200, date: "2026-06-17", type: "earn" },
  { id: "k5", label: "Pack de Prompts IA", amount: -80, date: "2026-06-16", type: "spend" },
  { id: "k6", label: "Desafio semanal", amount: 150, date: "2026-06-15", type: "earn" },
];

export const marketplace: MarketplaceItem[] = [
  { id: "mk1", title: "Plano de Marketing 90 Dias", type: "Template", description: "Template editável com calendário, canais e KPIs.", priceEur: 19, priceKnowledge: 120, rating: 4.9, reviews: 214, seller: "SmartySquad", cover: "from-sky-500 to-cyan-400", featured: true },
  { id: "mk2", title: "Pack 50 Prompts de Vendas", type: "Prompt", description: "Prompts testados para escrever emails e propostas.", priceEur: 9, priceKnowledge: 80, rating: 4.8, reviews: 132, seller: "João Mendes", cover: "from-violet-500 to-fuchsia-500" },
  { id: "mk3", title: "Automação: Faturas Recorrentes", type: "Automação", description: "Fluxo pronto para emitir e enviar faturas automaticamente.", priceEur: 29, rating: 4.7, reviews: 88, seller: "Pedro Nunes", cover: "from-indigo-500 to-violet-500" },
  { id: "mk4", title: "Mentoria 1:1 — Estratégia", type: "Mentoria", description: "60 minutos com um especialista para o teu negócio.", priceEur: 79, rating: 5.0, reviews: 45, seller: "Sofia Marques", cover: "from-emerald-500 to-teal-400", featured: true },
  { id: "mk5", title: "Kit de Identidade de Marca", type: "Template", description: "Guia de marca, paleta e templates de redes sociais.", priceEur: 24, priceKnowledge: 150, rating: 4.9, reviews: 176, seller: "Tomás Alves", cover: "from-rose-500 to-orange-400" },
  { id: "mk6", title: "Consultoria Financeira Express", type: "Consultoria", description: "Análise da tua tesouraria e plano de ação.", priceEur: 120, rating: 4.8, reviews: 31, seller: "Sofia Marques", cover: "from-amber-500 to-yellow-400" },
  { id: "mk7", title: "Modelo de Proposta Comercial", type: "Documento", description: "Documento profissional pronto a personalizar.", priceEur: 12, priceKnowledge: 90, rating: 4.6, reviews: 64, seller: "Carla Pinto", cover: "from-pink-500 to-rose-400" },
  { id: "mk8", title: "Dashboard de KPIs (Notion)", type: "Ferramenta", description: "Acompanha vendas, despesas e objetivos num só sítio.", priceEur: 15, rating: 4.7, reviews: 102, seller: "SmartySquad", cover: "from-teal-500 to-emerald-400" },
];

export const outsourcingProjects: OutsourcingProject[] = [
  { id: "op1", title: "Redesign do website da loja", category: "Web", budget: "800€ - 1.500€", proposals: 12, status: "Aberto", postedBy: "Atelier Luz", date: "2026-06-18" },
  { id: "op2", title: "Gestão de redes sociais (mensal)", category: "Marketing", budget: "400€/mês", proposals: 23, status: "Aberto", postedBy: "Padaria do Bairro", date: "2026-06-17" },
  { id: "op3", title: "Vídeo promocional 30s", category: "Vídeo", budget: "300€ - 600€", proposals: 8, status: "Em curso", postedBy: "FitZone", date: "2026-06-12" },
  { id: "op4", title: "Configurar automação de emails", category: "Automação", budget: "250€", proposals: 6, status: "Aberto", postedBy: "EcoVerde", date: "2026-06-16" },
  { id: "op5", title: "Logótipo e identidade visual", category: "Design", budget: "500€ - 900€", proposals: 31, status: "Concluído", postedBy: "Café Aurora", date: "2026-06-02" },
];

export const specialists: Specialist[] = [
  { id: "sp1", name: "André Sousa", role: "Designer de Marca", rating: 4.9, rate: "45€/h", skills: ["Branding", "Logo", "Figma"], available: true },
  { id: "sp2", name: "Beatriz Lima", role: "Especialista em Ads", rating: 4.8, rate: "55€/h", skills: ["Meta Ads", "Google Ads", "Analytics"], available: true },
  { id: "sp3", name: "Hugo Vieira", role: "Programador Web", rating: 5.0, rate: "60€/h", skills: ["Next.js", "Shopify", "SEO"], available: false },
  { id: "sp4", name: "Inês Carvalho", role: "Gestora de Conteúdos", rating: 4.7, rate: "35€/h", skills: ["Copywriting", "Instagram", "Vídeo"], available: true },
];

export const posts: Post[] = [
  { id: "p1", author: "André Sousa", role: "Designer", time: "há 2h", content: "Acabei de lançar a nova identidade de uma marca de café local ☕ O segredo? Ouvir mais e desenhar menos. Alguém quer feedback no seu logo? Comentem aqui 👇", likes: 48, comments: 12, group: "Branding & Design" },
  { id: "p2", author: "Beatriz Lima", role: "Marketing", time: "há 5h", content: "Dica rápida de anúncios: testem sempre 3 criativos diferentes antes de escalar. Esta semana baixei o custo por lead em 40% só com isto 🚀", likes: 96, comments: 27, group: "Marketing Digital", liked: true },
  { id: "p3", author: "Sofia Marques", role: "Consultora Financeira", time: "há 1 dia", content: "Pergunta para os empreendedores: já sabem qual é a vossa margem de contribuição? Se não, este é o número mais importante que estão a ignorar. Faço um workshop grátis na próxima semana 📊", likes: 134, comments: 41, group: "Finanças" },
  { id: "p4", author: "Pedro Nunes", role: "Automação", time: "há 1 dia", content: "Automatizei o onboarding de clientes da minha consultoria. Poupo 6 horas por semana. Partilho o fluxo no marketplace se houver interesse 👀", likes: 72, comments: 19, group: "Automação" },
];

export const events: Event[] = [
  { id: "e1", title: "Masterclass: IA para Vendas", type: "Masterclass", date: "2026-06-24", time: "18:00", host: "João Mendes", attendees: 312, registered: true },
  { id: "e2", title: "Workshop: Tesouraria sem Stress", type: "Workshop", date: "2026-06-26", time: "10:00", host: "Sofia Marques", attendees: 148, registered: false },
  { id: "e3", title: "Networking de Empreendedores — Lisboa", type: "Presencial", date: "2026-07-02", time: "19:00", host: "SmartySquad", attendees: 64, registered: false },
  { id: "e4", title: "Live Q&A: Marketing em 2026", type: "Online", date: "2026-07-05", time: "17:00", host: "Rita Ferreira", attendees: 521, registered: false },
];

export const conversations: Conversation[] = [
  { id: "c0", name: "Smarty AI", role: "O teu mentor de IA", lastMessage: "Como posso ajudar o teu negócio hoje?", time: "agora", unread: 0, online: true, isAI: true },
  { id: "c1", name: "André Sousa", role: "Designer de Marca", lastMessage: "Claro, envio-te a proposta amanhã!", time: "há 10m", unread: 2, online: true },
  { id: "c2", name: "Beatriz Lima", role: "Especialista em Ads", lastMessage: "Os resultados desta semana foram ótimos.", time: "há 2h", unread: 0, online: true },
  { id: "c3", name: "Grupo: Finanças", role: "12 membros", lastMessage: "Sofia: vejam o novo template!", time: "há 1 dia", unread: 5, online: false },
];

export const messagesByConversation: Record<string, Message[]> = {
  c0: [
    { id: "m1", from: "them", text: "Olá Mariana! Sou a Smarty AI 👋 Como posso ajudar o Atelier Luz hoje?", time: "09:01" },
    { id: "m2", from: "me", text: "Preciso de ideias de conteúdo para o Instagram esta semana.", time: "09:02" },
    { id: "m3", from: "them", text: "Perfeito! Com base no teu setor (decoração sustentável), aqui ficam 5 ideias prontas a publicar...", time: "09:02" },
  ],
  c1: [
    { id: "m1", from: "them", text: "Olá! Vi o teu projeto de redesign do website.", time: "11:20" },
    { id: "m2", from: "me", text: "Boa! Gostava de perceber prazos e orçamento.", time: "11:25" },
    { id: "m3", from: "them", text: "Claro, envio-te a proposta amanhã!", time: "11:30" },
  ],
};

export const notifications: Notification[] = [
  { id: "n1", title: "Nova missão disponível", body: "Pergunta algo à Smarty AI e ganha 25 Conhecimento.", time: "há 5m", read: false, type: "ai" },
  { id: "n2", title: "Subiste para o nível 7! 🎉", body: "Continua assim — faltam 360 XP para o nível 8.", time: "há 2h", read: false, type: "system" },
  { id: "n3", title: "André comentou a tua publicação", body: '"Adorei a tua abordagem, vamos falar!"', time: "há 4h", read: false, type: "community" },
  { id: "n4", title: "Curso a meio", body: "Continua \"IA para Pequenos Negócios\" — estás a 65%.", time: "há 1 dia", read: true, type: "course" },
  { id: "n5", title: "O teu trial termina em 2 dias", body: "Ativa o SmartySquad Pro para não perderes o acesso.", time: "há 1 dia", read: true, type: "billing" },
];

export const aiCategories: AICategory[] = [
  { id: "a1", title: "Analisar o meu negócio", description: "Diagnóstico rápido com pontos fortes e oportunidades.", icon: "📈", prompt: "Faz um diagnóstico ao meu negócio com base no meu perfil de empresa." },
  { id: "a2", title: "Criar plano de marketing", description: "Plano de 90 dias com canais e ações.", icon: "🎯", prompt: "Cria-me um plano de marketing de 90 dias." },
  { id: "a3", title: "Calendário de conteúdos", description: "1 mês de publicações prontas.", icon: "🗓️", prompt: "Cria um calendário de conteúdos de 30 dias para as minhas redes." },
  { id: "a4", title: "Escrever emails", description: "Sequências e emails de venda.", icon: "✉️", prompt: "Escreve-me uma sequência de 3 emails de venda." },
  { id: "a5", title: "Campanha de anúncios", description: "Estrutura, públicos e criativos.", icon: "📣", prompt: "Cria uma campanha de anúncios para o meu produto." },
  { id: "a6", title: "Plano financeiro", description: "Previsão e metas realistas.", icon: "💶", prompt: "Ajuda-me a criar um plano financeiro simples." },
  { id: "a7", title: "Proposta comercial", description: "Documento pronto a enviar.", icon: "📄", prompt: "Cria uma proposta comercial profissional." },
  { id: "a8", title: "Checklist", description: "Passos acionáveis para um objetivo.", icon: "✅", prompt: "Cria uma checklist para lançar um novo produto." },
  { id: "a9", title: "SOP / Processo", description: "Documenta um processo da empresa.", icon: "⚙️", prompt: "Cria um SOP para o atendimento ao cliente." },
  { id: "a10", title: "Estratégia de vendas", description: "Funil e abordagem de fecho.", icon: "🤝", prompt: "Define uma estratégia de vendas para o próximo trimestre." },
];

// Analytics demo series
export const revenueSeries = [
  { label: "Jan", value: 8200 },
  { label: "Fev", value: 9100 },
  { label: "Mar", value: 10400 },
  { label: "Abr", value: 11800 },
  { label: "Mai", value: 13200 },
  { label: "Jun", value: 15600 },
];

export const engagementSeries = [
  { label: "Seg", value: 42 },
  { label: "Ter", value: 58 },
  { label: "Qua", value: 51 },
  { label: "Qui", value: 67 },
  { label: "Sex", value: 73 },
  { label: "Sáb", value: 38 },
  { label: "Dom", value: 29 },
];

export const adminUsers = [
  { id: "1", name: "Mariana Costa", company: "Atelier Luz", plan: "Pro", status: "Ativo", joined: "2026-03-12" },
  { id: "2", name: "André Sousa", company: "Sousa Design", plan: "Pro", status: "Ativo", joined: "2026-02-28" },
  { id: "3", name: "Beatriz Lima", company: "BL Marketing", plan: "Trial", status: "Trial", joined: "2026-06-15" },
  { id: "4", name: "Hugo Vieira", company: "Vieira Web", plan: "Pro", status: "Ativo", joined: "2026-01-09" },
  { id: "5", name: "Inês Carvalho", company: "IC Conteúdos", plan: "Trial", status: "Cancelado", joined: "2026-05-20" },
];
