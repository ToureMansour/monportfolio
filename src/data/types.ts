/** Un texte traduit. */
export type L = { fr: string; en: string };

/** Résout un champ traduit selon la langue active. */
export const t = (value: L, lang: 'fr' | 'en'): string => value[lang];

export type Lang = 'fr' | 'en';

export type ProjectTag = 'web' | 'ia' | 'mobile' | 'backend';

export type Project = {
  slug: string;
  title: L;
  /** Ligne d'eyebrow affichée au-dessus du titre dans la grille. */
  category: L;
  summary: L;
  bullets: L[];
  stack: string[];
  image: string;
  link?: string;
  github?: string;
  year: string;
  client: L;
  /** Familles utilisées par le filtre de la page Projets. */
  tags: ProjectTag[];
  /** Image utilisée dans la galerie Portfolio. */
  gallery: boolean;
};

export type Service = {
  slug: string;
  title: L;
  text: L;
  icon:
    | 'code'
    | 'server'
    | 'layers'
    | 'sparkles'
    | 'mobile'
    | 'database'
    | 'globe'
    | 'cart'
    | 'wrench';
  /** Présentation longue affichée sur la page de détail. */
  intro: L;
  /** Ce qui est proposé dans la prestation. */
  offerings: L[];
  /** Déroulé de la prestation. */
  process: L[];
  /** Ce que le client doit fournir pour démarrer. */
  requirements: L[];
  /** Tarif indicatif. */
  pricing: L;
  /** Délai indicatif. */
  duration: L;
};

export type SkillGroup = {
  title: L;
  icon: 'monitor' | 'server' | 'cpu' | 'wrench';
  skills: string[];
};

export type ExperienceEntry = {
  role: L;
  company: L;
  period: L;
  points: L[];
};

export type EducationEntry = {
  degree: L;
  field: L;
  school: L;
  year: string;
};

export type TeamMember = {
  name: string;
  role: L;
  image: string;
  socials: { label: string; href: string }[];
};

export type Testimonial = {
  quote: L;
  name: string;
  role: L;
  rating: number;
  avatar: string;
};

export type FaqItem = {
  question: L;
  answer: L;
  category: 'process' | 'tech' | 'client';
};

export type BlogPost = {
  slug: string;
  title: L;
  excerpt: L;
  category: L;
  /** Date déjà formatée dans les deux langues. */
  date: L;
  readingTime: L;
  image: string;
  author: string;
  /** Corps de l'article, en blocs. */
  body: ArticleBlock[];
};

export type ArticleBlock =
  | { type: 'p'; text: L }
  | { type: 'h2'; text: L }
  | { type: 'quote'; text: L; cite?: L }
  | { type: 'list'; items: L[] }
  | { type: 'image'; src: string; alt: L; caption?: L };

export type GalleryItem = {
  src: string;
  alt: L;
  category: string;
  /** Taille de la tuile dans la grille asymétrique. */
  span: 'tall' | 'wide' | 'normal';
};
