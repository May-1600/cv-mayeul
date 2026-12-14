export const personalInfo = {
  name: "Mayeul de Charentenay",
  tagline: "Product Owner IA · Évaluation GenAI et déploiement métier",
  subtitle: "Data PO IA chez Orange · Implémentation IA indépendante · ESSEC Global BBA",
  pitch:
    "Data Product Owner IA en alternance chez Orange : évaluation de LLM sur des cas B2B et acculturation de plus de 300 collaborateurs. En indépendant, je cadre et déploie des outils IA avec les équipes métier et IT.",
  email: "mayeuldecharentenay@gmail.com",
  linkedin: "https://www.linkedin.com/in/mayeul-de-charentenay/",
  photo: "/photo-mayeul.jpg",
};

export interface Project {
  title: string;
  company: string;
  description: string;
  longDescription: string;
  tags: string[];
  metric?: string;
  gradient: string;
  emoji: string;
  url?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "Évaluation de LLM sur des usages B2B",
    company: "Orange",
    description:
      "Critères d'évaluation des réponses de LLM tirés des besoins commerciaux B2B, comparaison et recommandations à la direction.",
    longDescription:
      "Traduction des besoins des équipes commerciales B2B en critères permettant de juger les réponses de LLM, comparaison des résultats et présentation de recommandations à la direction. En parallèle, formations et acculturation de plus de 300 collaborateurs à Live Intelligence, l'outil IA interne d'Orange, à partir d'usages concrets dans leur travail. Les détails des travaux internes ne sont pas publiés.",
    tags: ["Évaluation LLM", "GenAI", "Product Ownership", "Acculturation"],
    metric: "Plus de 300 collaborateurs accompagnés",
    gradient: "from-blue-500/20 to-cyan-500/20",
    emoji: "🤖",
  },
  {
    title: "Aide à la réponse aux appels d'offres",
    company: "TBES · Mission indépendante",
    description:
      "Outil qui retrouve des références de prix, les exporte dans Excel et laisse la validation à l'humain.",
    longDescription:
      "Entretiens avec les équipes métier et IT, démonstrations de prototypes, puis choix des priorités du pilote à partir des retours des utilisateurs. Livraison d'un outil d'aide à la réponse aux appels d'offres : recherche de références de prix, export Excel et validation humaine. Le code et les données du client restent privés.",
    tags: ["Cadrage métier", "Prototypage", "IA", "Excel"],
    gradient: "from-violet-500/20 to-fuchsia-500/20",
    emoji: "📑",
  },
  {
    title: "Un point d'accès Claude pour deux CRM",
    company: "TBES · Mission indépendante",
    description:
      "Connecteur Claude pour le CRM commercial et le CRM des appels d'offres, dans les permissions existantes.",
    longDescription:
      "Déploiement d'un connecteur Claude pour deux CRM, commercial et appels d'offres : chaque salarié n'accède qu'à ce que ses permissions existantes lui ouvrent. Démonstration aux équipes et guide de prise en main. Le code et les données du client restent privés.",
    tags: ["Claude", "MCP", "CRM", "Permissions"],
    gradient: "from-indigo-500/20 to-blue-500/20",
    emoji: "🔌",
  },
  {
    title: "Système IA local pour PME",
    company: "Side project",
    description:
      "Infrastructure IA clé en main déployable sur Mac Mini avec 6 modules métier.",
    longDescription:
      "Système IA déployable sur Mac Mini ou mini-PC chez un client PME. Architecture Docker Compose : n8n (orchestration de workflows), Ollama (LLM local Mistral/Qwen), Qdrant (base vectorielle), PostgreSQL. Frontend Next.js avec interface chat RAG, pilotage des automatisations et tableau de bord. 6 modules : RAG documentaire, chatbot site web, OCR factures, CRM/RDV, automatisation SMS, SEO/GEO.",
    tags: ["n8n", "Ollama", "Qdrant", "Docker", "Next.js", "PostgreSQL"],
    metric: "6 modules métier",
    gradient: "from-emerald-500/20 to-teal-500/20",
    emoji: "⚙️",
    demo: "/projects/box-demo.gif",
  },
  {
    title: "Réseau social interne d'équipe",
    company: "Orange",
    description:
      "Plateforme pour connecter les collaborateurs : profils, compétences, carte collaborative.",
    longDescription:
      "Hub digital interne pour une équipe IA. Permet aux collaborateurs de partager leur profil (rôle, compétences, bio), de rechercher des experts par compétence, et de contribuer à une carte collaborative des restaurants à proximité avec géolocalisation Leaflet.js + OpenStreetMap. Construit en JavaScript vanilla pour une intégration légère sans dépendances lourdes.",
    tags: ["JavaScript", "Leaflet.js", "OpenStreetMap", "CSS Grid"],
    metric: "Projet interne",
    gradient: "from-red-500/20 to-orange-500/20",
    emoji: "👥",
    demo: "/projects/entrenoo-demo.gif",
  },
  {
    title: "Boutique de beats en ligne",
    company: "Projet client",
    description:
      "E-commerce Shopify pour un producteur musical. Catalogue, préécoute, paiement.",
    longDescription:
      "Boutique e-commerce Shopify pour Trave, producteur musical. Catalogue de beats avec préécoute intégrée, paiement en ligne (Stripe via Shopify), design custom sur thème Liquid, pages produit optimisées. Le client gère son catalogue en autonomie depuis le back-office Shopify.",
    tags: ["Shopify", "Liquid", "E-commerce", "Design"],
    metric: "En production",
    gradient: "from-yellow-500/20 to-orange-500/20",
    emoji: "🎵",
    url: "https://travebeats.com",
    demo: "/projects/beats-demo.gif",
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlight?: string;
}

export const experiences: Experience[] = [
  {
    role: "Data Product Owner IA",
    company: "Orange",
    period: "Sept 2025 — Déc 2026",
    description:
      "Formations et acculturation de plus de 300 collaborateurs à Live Intelligence, l'outil IA interne d'Orange, à partir d'usages concrets dans leur travail. Traduction des besoins commerciaux B2B en critères d'évaluation des réponses de LLM ; comparaison des résultats et présentation de recommandations à la direction.",
    highlight: "Alternance",
  },
  {
    role: "Implémentation IA indépendante",
    company: "TBES",
    period: "Mars 2026 — Présent",
    description:
      "Entretiens métier et IT, démonstrations de prototypes et choix des priorités du pilote à partir des retours utilisateurs. Livraison d'un outil d'aide à la réponse aux appels d'offres (recherche de références de prix, export Excel, validation humaine). Déploiement d'un connecteur Claude pour deux CRM, avec des accès selon les permissions existantes, une démonstration et un guide de prise en main.",
    highlight: "Mission en cours",
  },
  {
    role: "Assistant gestion privée",
    company: "DNCA Finance",
    period: "Déc 2024 — Mars 2025",
    description:
      "Mise à jour des dossiers KYC et CRM, suivi administratif des comptes et préparation des rendez-vous clients, avec attention à la qualité des données.",
  },
  {
    role: "Responsable Communication",
    company: "BDE Global BBA ESSEC (RNK)",
    period: "Janv 2024 — Janv 2025",
    description:
      "Pilotage de la stratégie de communication (identité visuelle, supports print et digitaux, réseaux sociaux). Conception et lancement d'une application web événementielle utilisée par plus de 800 étudiants lors d'un événement. Montée en compétences autonome sur After Effects et Premiere Pro en 2 mois.",
  },
  {
    role: "Assistant commercial stagiaire",
    company: "Haxoneo",
    period: "Juin — Août 2023",
    description:
      "Recherche et qualification de prospects sur les sites d'entreprises et par phoning ; enrichissement des fiches Pipedrive pour la prospection et le suivi commercial.",
  },
  {
    role: "Global BBA",
    company: "ESSEC Business School",
    period: "2022 — Présent",
    description:
      "Programme Grande École à Cergy. Mobilité intercampus au Maroc (janv – avr 2024). Échange au Japon (mars – août 2025).",
  },
];

export interface SkillCategory {
  name: string;
  emoji: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "IA & Automatisation",
    emoji: "🧠",
    skills: [
      "Claude API",
      "Claude Code",
      "Codex",
      "OpenAI",
      "Ollama",
      "Prompt Engineering",
      "RAG",
      "Agents IA",
      "MCP",
      "n8n",
    ],
  },
  {
    name: "Data",
    emoji: "📊",
    skills: ["Dataiku", "BigQuery", "Python", "SQL", "Qdrant", "PostgreSQL", "Supabase"],
  },
  {
    name: "Développement",
    emoji: "💻",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "Flutter", "Docker"],
  },
  {
    name: "Business",
    emoji: "💼",
    skills: [
      "Product Management",
      "Salesforce",
      "Apollo",
      "Prospection",
      "Notion",
      "Obsidian",
    ],
  },
];
