import type { ComponentType, SVGProps } from "react";
import {
  AdonisJsIcon,
  AntigravityIcon,
  CapacitorIcon,
  IntellijIcon,
  IonicIcon,
  JavaIcon,
  JestIcon,
  MysqlIcon,
  OpenCodeIcon,
  PostgresqlIcon,
  PostmanIcon,
  TailwindIcon,
  TypescriptIcon,
  ViteIcon,
} from "../assets/svgs";
import qualiosLogo from "../assets/images/qualios.png";
import zenparkLogo from "../assets/images/zenpark.png";
import garbocomLogo from "../assets/images/garbocom_logo.jpg";
import logoIut from "../assets/images/iut.png";
import planiboufLogo from "../assets/images/projects/planibouf.png";
import landing1Image from "../assets/images/projects/landing1.jpg";
import landing2Image from "../assets/images/projects/landing2.jpg";
import landing3Image from "../assets/images/projects/landing3.jpg";
import githubSnapshot from "./github.generated.json";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export const CURRENT_YEAR = new Date().getFullYear();

export type AvailabilityStatus = "available" | "open" | "employed";

export const PROFILE = {
  name: "Aboubacar Mamane Ibrahim",
  alias: "Aboudebug",
  jpAlias: "アブデバッグ",
  role: "Développeur full-stack",
  roleAlternates: [
    "Développeur full-stack",
    "Chimie ⟶ Code · 全力",
    "Java · Ionic · Mobile",
  ] as const,
  /** Année de début de la reconversion — calcul d'ancienneté automatique. */
  careerStartYear: 2022,
  /**
   * Modifie uniquement ce bloc pour mettre à jour ton badge de statut partout sur le site.
   * Valeurs de status : "available" (vert), "open" (or Ki), "employed" (discret).
   */
  availability: {
    status: "employed" as AvailabilityStatus,
    label: "En poste · Qualios",
    detail: "Vandœuvre-lès-Nancy · Full-Stack & Mobile",
  },
  /** Renseigne ton e-mail ici (ex: "contact@aboudebug.com") pour activer le bouton « Copier l'e-mail ». */
  email: "",
  bio: "En 2022, après cinq ans en chimie, j'ai choisi de me réorienter vers le développement web et mobile, découvrant ainsi une nouvelle passion. J'ai depuis acquis des compétences solides et réalisé divers projets, développant une maîtrise complète du cycle de développement, de la conception à la mise en production, avec un souci constant du détail et de l'optimisation.",
  github: "https://github.com/between27",
  githubUsername: "between27",
  linkedin: "https://www.linkedin.com/in/aboubacar-mamane-ibrahim-b395a4262/",
} as const;

export function getYearsInTech(): number {
  return Math.max(1, CURRENT_YEAR - PROFILE.careerStartYear);
}

export const NAV_LINKS = [
  { id: "presentation", label: "Présentation", index: "01", episode: "第01話", jp: "紹介" },
  { id: "competences", label: "Compétences", index: "02", episode: "第02話", jp: "技術" },
  { id: "parcours", label: "Parcours", index: "03", episode: "第03話", jp: "経歴" },
  { id: "projets", label: "Projets", index: "04", episode: "第04話", jp: "任務" },
] as const;

export interface OrbitTech {
  id: string;
  name: string;
  symbol: string;
  stars: number;
  power: string;
  note: string;
  Icon: IconComponent;
  angleDeg: number;
}

/**
 * 6 orbes techniques en orbite autour du visuel manga (★1 à ★6), alignées sur ta stack actuelle.
 */
export const ORBIT_TECHS: OrbitTech[] = [
  {
    id: "java",
    name: "Java",
    symbol: "Ja",
    stars: 1,
    power: "9 300",
    note: "Back-end & logique métier chez Qualios",
    Icon: JavaIcon,
    angleDeg: 315,
  },
  {
    id: "typescript",
    name: "TypeScript",
    symbol: "Ts",
    stars: 2,
    power: "9 150",
    note: "Typage strict web & mobile",
    Icon: TypescriptIcon,
    angleDeg: 15,
  },
  {
    id: "ionic",
    name: "Ionic",
    symbol: "Io",
    stars: 3,
    power: "9 050",
    note: "Interfaces mobiles hybrides",
    Icon: IonicIcon,
    angleDeg: 75,
  },
  {
    id: "capacitor",
    name: "Capacitor",
    symbol: "Cp",
    stars: 4,
    power: "8 900",
    note: "Pont natif iOS & Android",
    Icon: CapacitorIcon,
    angleDeg: 135,
  },
  {
    id: "adonis",
    name: "AdonisJS",
    symbol: "Ad",
    stars: 5,
    power: "8 750",
    note: "API Node.js structurées",
    Icon: AdonisJsIcon,
    angleDeg: 195,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    symbol: "Pg",
    stars: 6,
    power: "8 600",
    note: "Bases relationnelles solides",
    Icon: PostgresqlIcon,
    angleDeg: 255,
  },
];

export type SkillCategory = "all" | "lang" | "web" | "mobile" | "data" | "tools";

export interface SkillCategoryOption {
  id: SkillCategory;
  label: string;
}

export const SKILL_CATEGORIES: SkillCategoryOption[] = [
  { id: "all", label: "Tout" },
  { id: "lang", label: "Langages" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "data", label: "Données" },
  { id: "tools", label: "Outils & Tests" },
];

export interface SkillElement {
  id: string;
  number: string;
  symbol: string;
  name: string;
  category: Exclude<SkillCategory, "all">;
  family: string;
  Icon?: IconComponent;
}

export const SKILL_ELEMENTS: SkillElement[] = [
  { id: "ts", number: "01", symbol: "Ts", name: "TypeScript", category: "lang", family: "Langage", Icon: TypescriptIcon },
  { id: "java", number: "02", symbol: "Ja", name: "Java", category: "lang", family: "Langage", Icon: JavaIcon },
  { id: "adonis", number: "03", symbol: "Ad", name: "AdonisJS", category: "web", family: "Web", Icon: AdonisJsIcon },
  { id: "tailwind", number: "04", symbol: "Tw", name: "Tailwind CSS", category: "web", family: "Web", Icon: TailwindIcon },
  { id: "ionic", number: "05", symbol: "Io", name: "Ionic", category: "mobile", family: "Mobile", Icon: IonicIcon },
  { id: "capacitor", number: "06", symbol: "Cp", name: "Capacitor", category: "mobile", family: "Mobile", Icon: CapacitorIcon },
  { id: "mysql", number: "07", symbol: "My", name: "MySQL", category: "data", family: "BDD", Icon: MysqlIcon },
  { id: "pg", number: "08", symbol: "Pg", name: "PostgreSQL", category: "data", family: "BDD", Icon: PostgresqlIcon },
  { id: "vite", number: "09", symbol: "Vi", name: "Vite", category: "tools", family: "Outil", Icon: ViteIcon },
  { id: "jest", number: "10", symbol: "Je", name: "Jest", category: "tools", family: "Tests", Icon: JestIcon },
  { id: "postman", number: "11", symbol: "Pm", name: "Postman", category: "tools", family: "Outil", Icon: PostmanIcon },
  { id: "intellij", number: "12", symbol: "Ij", name: "IntelliJ IDEA", category: "tools", family: "IDE", Icon: IntellijIcon },
  { id: "opencode", number: "13", symbol: "Oc", name: "OpenCode", category: "tools", family: "IA Dev", Icon: OpenCodeIcon },
  { id: "antigravity", number: "14", symbol: "Ag", name: "Antigravity", category: "tools", family: "IA Dev", Icon: AntigravityIcon },
];

export interface StackReaction {
  id: string;
  label: string;
  formula: string;
  elements: string[];
}

/** Combos / Fusions cliquables ou survolables pour illuminer les synergies de la stack. */
export const STACK_REACTIONS: StackReaction[] = [
  {
    id: "qualios",
    label: "Stack Qualios",
    formula: "Ja × Io × Cp × Ts",
    elements: ["java", "ionic", "capacitor", "ts", "intellij"],
  },
  {
    id: "backend-api",
    label: "Back-End & API",
    formula: "Ts × Ad × Pg",
    elements: ["ts", "adonis", "pg", "mysql", "postman"],
  },
  {
    id: "ai-workflow",
    label: "Outils & IA Dev",
    formula: "Ag × Oc × Ij",
    elements: ["antigravity", "opencode", "intellij", "vite", "jest"],
  },
];

export interface PracticeGroup {
  title: string;
  jp: string;
  items: string[];
}

export const PRACTICE_GROUPS: PracticeGroup[] = [
  {
    title: "Ingénierie & Qualité",
    jp: "品質",
    items: ["TDD", "Tests d'intégration", "Git flow", "ELK"],
  },
  {
    title: "Gestion de projet",
    jp: "進行",
    items: ["Kanban", "Méthode Agile", "Scrum"],
  },
  {
    title: "Langues",
    jp: "言語",
    items: ["Français (Natif)", "Anglais (B1)"],
  },
];

export interface ResumeEntry {
  title: string;
  company: string;
  place: string;
  period: string;
  arc: string;
  startYear: number;
  endYear: number;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  tasks?: string[];
  techs?: string[];
}

export const EXPERIENCES: ResumeEntry[] = [
  {
    title: "Développeur Full-Stack & Mobile",
    company: "Qualios",
    place: "Vandœuvre-lès-Nancy, France",
    period: "Fév. 2025 — Présent",
    arc: "ARC 03 · ACTUEL",
    startYear: 2025,
    endYear: CURRENT_YEAR,
    logo: qualiosLogo,
    logoWidth: 220,
    logoHeight: 220,
    tasks: [
      "Développement et évolution d'applications mobiles hybrides avec Ionic et Capacitor.",
      "Conception et maintenance de fonctionnalités back-end en Java.",
      "Amélioration continue de la qualité logicielle et du déploiement.",
    ],
    techs: ["Java", "Ionic", "Capacitor"],
  },
  {
    title: "Stagiaire Développeur mobile",
    company: "Zenpark",
    place: "Rennes, France",
    period: "Fév. 2024 — Juin 2024",
    arc: "ARC 02 · MOBILE",
    startYear: 2024,
    endYear: 2024,
    logo: zenparkLogo,
    logoWidth: 180,
    logoHeight: 180,
    tasks: [
      "Automatiser les tests d'intégration pour une application mobile avec Detox.",
      "Ajouter de nouvelles fonctionnalités pour répondre aux besoins des utilisateurs.",
      "Assurer le déploiement continu des mises à jour stables.",
    ],
    techs: ["TypeScript", "React Native", "Detox", "Firebase"],
  },
  {
    title: "Stagiaire Développeur Web E-Commerce",
    company: "Garbocom",
    place: "Metz, France",
    period: "Juin 2023 — Août 2023",
    arc: "ARC 01 · WEB",
    startYear: 2023,
    endYear: 2023,
    logo: garbocomLogo,
    logoWidth: 200,
    logoHeight: 200,
    tasks: [
      "Mise en place de sites de réservation de chambres d'hôtel avec le plugin Motopress.",
      "Adaptation responsive sur plusieurs plateformes.",
    ],
    techs: ["WordPress", "HTML", "CSS"],
  },
];

export const FORMATIONS: ResumeEntry[] = [
  {
    title: "BUT Informatique — Réalisation d'applications",
    company: "IUT de Metz",
    place: "Metz, France",
    period: "Sept. 2023 — Juin 2024",
    arc: "DOJO 02",
    startYear: 2023,
    endYear: 2024,
    logo: logoIut,
    logoWidth: 1280,
    logoHeight: 768,
  },
  {
    title: "DUT Informatique — Réalisation d'applications",
    company: "IUT de Metz",
    place: "Metz, France",
    period: "Sept. 2022 — Août 2023",
    arc: "DOJO 01",
    startYear: 2022,
    endYear: 2023,
    logo: logoIut,
    logoWidth: 1280,
    logoHeight: 768,
  },
];

export interface Project {
  title: string;
  tagline?: string;
  description: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  techs: string[];
  link?: string;
  github?: string;
  domain: string;
  year?: string;
  status?: "En production" | "En cours" | "Open source" | "Archive";
  highlights?: { label: string; value: string }[];
}

export const FEATURED_PROJECTS: Project[] = [
  {
    title: "Planibouf",
    tagline: "Tracker nutritionnel léger, bienveillant et offline-first.",
    description:
      "Application mobile pensée pour noter ses repas en moins de 5 secondes, suivre son énergie et ses macros sans culpabilité, créer ses recettes et les partager d'un compte à l'autre — entièrement utilisable hors connexion.",
    image: planiboufLogo,
    imageWidth: 440,
    imageHeight: 440,
    imageAlt: "Mascotte et logo de l'application mobile Planibouf",
    techs: [
      "Tauri 2",
      "Svelte 5",
      "Rust",
      "TypeScript",
      "AdonisJS",
      "PostgreSQL",
      "SQLite",
    ],
    domain: "Application mobile · Offline-first",
    year: "2026",
    status: "En cours",
    highlights: [
      {
        label: "Rapidité & UX",
        value: "Ajout d'un aliment récent en < 5 s, scan code-barres et partage de recettes entre comptes.",
      },
      {
        label: "Moteur Offline-first",
        value: "SQLite embarqué en Rust (rusqlite), outbox transactionnelle et synchronisation idempotente.",
      },
      {
        label: "Backend & Données",
        value: "API AdonisJS 7 + PostgreSQL + pipeline nutritionnel OpenFoodFacts.",
      },
      {
        label: "Philosophie",
        value: "Gratuit, sans publicité, compte optionnel et zéro culpabilisation.",
      },
    ],
  },
];

export interface SyncedGithubRepo {
  name: string;
  description: string;
  url: string;
  homepage?: string;
  language?: string;
  topics: string[];
  stars: number;
  updatedAt: string;
}

export const GITHUB_SYNC = githubSnapshot as {
  updatedAt: string | null;
  username: string;
  repos: SyncedGithubRepo[];
};

export const ARCHIVE_LANDINGS: Project[] = [
  {
    title: "Landing 1",
    description: "Intégration responsive réalisée à partir d'une maquette.",
    image: landing1Image,
    imageWidth: 660,
    imageHeight: 680,
    imageAlt: "Aperçu de la landing page numéro 1",
    techs: ["React", "Vite", "Tailwind"],
    link: "https://landing1.aboudebug.com",
    github: "https://github.com/between27/amena-webpage",
    domain: "landing1.aboudebug.com",
    status: "Archive",
  },
  {
    title: "Landing 2",
    description: "Intégration responsive réalisée à partir d'une maquette.",
    image: landing2Image,
    imageWidth: 680,
    imageHeight: 442,
    imageAlt: "Aperçu de la landing page numéro 2",
    techs: ["React", "Vite", "Tailwind"],
    link: "https://landing2.aboudebug.com",
    github: "https://github.com/between27/amena-webpage1",
    domain: "landing2.aboudebug.com",
    status: "Archive",
  },
  {
    title: "Landing 3",
    description: "Intégration responsive réalisée à partir d'une maquette.",
    image: landing3Image,
    imageWidth: 680,
    imageHeight: 420,
    imageAlt: "Aperçu de la landing page numéro 3",
    techs: ["React", "Vite", "Tailwind"],
    link: "https://landing3.aboudebug.com",
    github: "https://github.com/between27/amena-webpage3",
    domain: "landing3.aboudebug.com",
    status: "Archive",
  },
];

export const MARQUEE_ITEMS = [
  "Java",
  "TypeScript",
  "Ionic",
  "Capacitor",
  "AdonisJS",
  "Tailwind CSS",
  "PostgreSQL",
  "MySQL",
  "Vite",
  "Jest",
  "Postman",
  "IntelliJ IDEA",
  "OpenCode",
  "Antigravity",
];
