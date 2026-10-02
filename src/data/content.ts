import { site } from './site';
import type { Project, SkillGroup, ExperienceEntry, Testimonial, GalleryItem, TeamMember } from './types';

/* ------------------------------------------------------------------ */
/* Projets — contenu conservé depuis l'ancienne version du site        */
/* ------------------------------------------------------------------ */
export const projects: Project[] = [
  {
    slug: 'portfolio-professionnel',
    title: { fr: 'Portfolio Professionnel', en: 'Professional Portfolio' },
    category: { fr: 'React · TypeScript', en: 'React · TypeScript' },
    summary: {
      fr: 'Portfolio moderne et interactif développé avec React, TypeScript et Tailwind CSS. Présentation des compétences et des réalisations avec des animations fluides et une expérience utilisateur optimisée.',
      en: 'Modern interactive portfolio built with React, TypeScript and Tailwind CSS. Showcases skills and projects with fluid animations and an optimised user experience.',
    },
    bullets: [
      { fr: 'Titres révélés ligne par ligne au scroll', en: 'Headlines revealed line by line on scroll' },
      { fr: 'Navigation par hash et scroll-spy', en: 'Hash navigation and scroll-spy' },
      { fr: 'Bilingue FR/EN sans rechargement', en: 'FR/EN bilingual with no reload' },
      { fr: 'Déployé sur Vercel', en: 'Deployed on Vercel' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    image: '/portfolio.png',
    link: 'https://mansourtoure.vercel.app/',
    year: '2025',
    client: { fr: 'Projet personnel', en: 'Personal project' },
    gallery: true,
  },
  {
    slug: 'llb-gestion',
    title: { fr: 'LLB Gestion', en: 'LLB Gestion' },
    category: { fr: 'Laravel · MySQL', en: 'Laravel · MySQL' },
    summary: {
      fr: 'Plateforme complète de gestion locative pour administrer vos biens immobiliers, vos parcelles et suivre l’activité de votre flotte de motos taxis en temps réel.',
      en: 'Complete rental management platform to administer real estate, plots and track a motorcycle taxi fleet in real time.',
    },
    bullets: [
      { fr: 'Gestion locative, parcelles et CBN', en: 'Rentals, plots and CBN management' },
      { fr: 'Suivi temps réel de la flotte', en: 'Real-time fleet tracking' },
      { fr: 'Rôles et permissions par agent', en: 'Per-agent roles and permissions' },
      { fr: 'Blade + Tailwind pour l’admin', en: 'Blade + Tailwind for the admin' },
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS'],
    image: '/llb-gestion.png',
    year: '2025',
    client: { fr: 'LLB', en: 'LLB' },
    gallery: true,
  },
  {
    slug: 'devcommande',
    title: { fr: 'DevCommande', en: 'DevCommande' },
    category: { fr: 'React · IA', en: 'React · AI' },
    summary: {
      fr: 'Outil intelligent de gestion de commandes avec IA intégrée. Enregistrez, mettez en favoris et recherchez n’importe quelle commande dans tous les langages et frameworks grâce à l’IA avancée.',
      en: 'Intelligent command manager with built-in AI. Save, bookmark and search any command across all languages and frameworks thanks to advanced AI.',
    },
    bullets: [
      { fr: 'Recherche par langage et framework', en: 'Search by language and framework' },
      { fr: 'Favoris et historique persistés', en: 'Persisted favourites and history' },
      { fr: 'Suggestion de commandes par IA', en: 'AI-powered command suggestions' },
      { fr: 'Déployé sur Vercel', en: 'Deployed on Vercel' },
    ],
    stack: ['React', 'TypeScript', 'IA', 'API REST', 'Vercel'],
    image: '/devcommande.png',
    link: 'https://devsuite-tan.vercel.app/',
    year: '2025',
    client: { fr: 'Projet personnel', en: 'Personal project' },
    gallery: true,
  },
  {
    slug: 'mediconseil',
    title: { fr: 'MediConseil', en: 'MediConseil' },
    category: { fr: 'Node.js · IA', en: 'Node.js · AI' },
    summary: {
      fr: 'Chatbot médical intelligent pour la recommandation de traitements basé sur l’IA. Votre partenaire de santé avec triage 24/7 et accès aux dossiers patients.',
      en: 'Intelligent medical chatbot for treatment recommendations powered by AI. Your health partner with 24/7 triage and patient record access.',
    },
    bullets: [
      { fr: 'Triage médical 24/7', en: '24/7 medical triage' },
      { fr: 'Recommandation de traitements', en: 'Treatment recommendations' },
      { fr: 'Accès aux dossiers patients', en: 'Patient record access' },
      { fr: 'API Express + base MySQL', en: 'Express API + MySQL database' },
    ],
    stack: ['Node.js', 'Express.js', 'JavaScript', 'MySQL', 'IA'],
    image: '/mediconseil.png',
    year: '2025',
    client: { fr: 'Projet personnel', en: 'Personal project' },
    gallery: true,
  },
];

/* ------------------------------------------------------------------ */
/* Expertise technique — repris de l’ancienne section Expertise        */
/* ------------------------------------------------------------------ */
export const expertise: SkillGroup[] = [
  {
    title: { fr: 'Frontend', en: 'Frontend' },
    icon: 'monitor',
    skills: ['React', 'TypeScript', 'React Native', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    title: { fr: 'Backend', en: 'Backend' },
    icon: 'server',
    skills: ['Laravel', 'Node.js', 'Express', 'PHP', 'REST APIs'],
  },
  {
    title: { fr: 'Architecture & API', en: 'Architecture & API' },
    icon: 'cpu',
    skills: ['Clean Architecture', 'MySQL', 'Modularisation', 'Auth', 'OpenAPI'],
  },
  {
    title: { fr: 'Outils & DevOps', en: 'Tools & DevOps' },
    icon: 'wrench',
    skills: ['Git', 'Vite', 'Vercel', 'Postman', 'Docker'],
  },
];

export const vision = {
  title: { fr: 'Vision technique', en: 'Technical vision' },
  text: {
    fr: 'Spécialisé dans l’écosystème full-stack, je privilégie des architectures propres (Clean Architecture) et évolutives. Mon expertise me permet de transformer des besoins complexes en solutions numériques fluides et performantes.',
    en: 'Specialising in the full-stack ecosystem, I favour clean and scalable (Clean Architecture) designs. It lets me turn complex requirements into fluid, high-performing digital solutions.',
  },
};

/* ------------------------------------------------------------------ */
/* Parcours — repris de l’ancienne section Experience                  */
/* ------------------------------------------------------------------ */
export const experience: ExperienceEntry[] = [
  {
    role: { fr: 'Développeur Web & Mobile', en: 'Web & Mobile Developer' },
    company: { fr: 'Indépendant', en: 'Freelance' },
    period: { fr: 'Juillet 2025 — Présent', en: 'July 2025 — Present' },
    points: [
      {
        fr: 'Développement et optimisation d’applications mobiles performantes.',
        en: 'Development and optimisation of high-performance mobile applications.',
      },
      {
        fr: 'Migration technologique de Flutter vers React Native pour une meilleure maintenabilité.',
        en: 'Technology migration from Flutter to React Native for better maintainability.',
      },
      {
        fr: 'Conception et intégration d’APIs REST robustes.',
        en: 'Design and integration of robust REST APIs.',
      },
      {
        fr: 'Mise en œuvre d’architectures modulaires (RCS) pour des systèmes évolutifs.',
        en: 'Implementation of modular architectures (RCS) for scalable systems.',
      },
    ],
  },
];

export const education = {
  degree: { fr: 'Licence Professionnelle', en: 'Professional Bachelor' },
  field: { fr: 'Système Informatique et Logiciel', en: 'Computer Systems and Software' },
  school: { fr: 'ESM-BENIN Calavi', en: 'ESM-BENIN Calavi' },
  year: '2025',
};

/* ------------------------------------------------------------------ */
/* Témoignages                                                        */
/* ------------------------------------------------------------------ */
export const testimonials: Testimonial[] = [
  {
    quote: {
      fr: 'Mansour a repris notre plateforme de gestion locative en deux mois. Le code est lisible, la base de données est saine et l’équipe a pu reprendre le projet sans lui.',
      en: 'Mansour took over our rental management platform in two months. The code is readable, the database is clean and the team was able to continue on its own.',
    },
    name: 'Hervé Aholou',
    role: { fr: 'Directeur, LLB Gestion', en: 'Director, LLB Gestion' },
    rating: 5,
    avatar: '/images/placeholders/team-2.svg',
  },
  {
    quote: {
      fr: 'L’application mobile a été livrée avec un niveau de finitionrare. Le parcours de connexion est simple, les animations sont légères et rien ne saccade sur nos téléphones d’entrée de gamme.',
      en: 'The mobile app shipped with rare polish. The onboarding is simple, the animations are light and nothing stutters on our entry-level phones.',
    },
    name: 'Aïcha Dossou',
    role: { fr: 'Product Owner, DevCommande', en: 'Product Owner, DevCommande' },
    rating: 5,
    avatar: '/images/placeholders/team-3.svg',
  },
  {
    quote: {
      fr: 'Le cadrage a été fait en amont, ce qui nous a évité six mois de Corrections. Les APIs sont documentées et l’intégration a pris une semaine.',
      en: 'Scoping happened upfront, saving us six months of rework. The APIs are documented and integration took a week.',
    },
    name: 'Yannick Sossa',
    role: { fr: 'CTO, Meditech Bénin', en: 'CTO, Meditech Benin' },
    rating: 5,
    avatar: '/images/placeholders/team-4.svg',
  },
];

/* ------------------------------------------------------------------ */
/* Équipe — photos de remplacement à remplacer                         */
/* ------------------------------------------------------------------ */
const teamSocials = (handle: string) => [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Twitter', href: 'https://twitter.com/' },
  { label: 'GitHub', href: `https://github.com/${handle}` },
];

export const team: TeamMember[] = [
  {
    name: 'Mansour Touré',
    role: { fr: 'Lead Developer · Backend & Mobile', en: 'Lead Developer · Backend & Mobile' },
    image: '/profile.png',
    socials: teamSocials('ToureMansour'),
  },
  {
    name: 'Serge Ahouandjinou',
    role: { fr: 'Développeur Frontend', en: 'Frontend Developer' },
    image: '/images/placeholders/team-2.svg',
    socials: teamSocials('ToureMansour'),
  },
  {
    name: 'Fadilatou Bio Tchané',
    role: { fr: 'Développeuse React Native', en: 'React Native Developer' },
    image: '/images/placeholders/team-3.svg',
    socials: teamSocials('ToureMansour'),
  },
  {
    name: 'Junior Akplogan',
    role: { fr: 'Ingénieur DevOps & Base de données', en: 'DevOps & Database Engineer' },
    image: '/images/placeholders/team-4.svg',
    socials: teamSocials('ToureMansour'),
  },
  {
    name: 'Nadège Kougblenou',
    role: { fr: 'Product Designer', en: 'Product Designer' },
    image: '/images/placeholders/team-5.svg',
    socials: teamSocials('ToureMansour'),
  },
  {
    name: 'Rodrigue Hounkpatin',
    role: { fr: 'Ingénieur QA & Tests automatisés', en: 'QA Engineer & Automation' },
    image: '/images/placeholders/team-6.svg',
    socials: teamSocials('ToureMansour'),
  },
];

/* ------------------------------------------------------------------ */
/* Galerie — mélange captures réelles + visuels de remplacement         */
/* ------------------------------------------------------------------ */
export const gallery: GalleryItem[] = [
  { src: '/llb-gestion.png', alt: { fr: 'Tableau de bord LLB Gestion', en: 'LLB Gestion dashboard' }, category: 'web', span: 'tall' },
  { src: '/images/placeholders/gallery-2.svg', alt: { fr: 'Design system React', en: 'React design system' }, category: 'web', span: 'wide' },
  { src: '/portfolio.png', alt: { fr: 'Page d’accueil du portfolio', en: 'Portfolio home page' }, category: 'web', span: 'normal' },
  { src: '/devcommande.png', alt: { fr: 'Interface DevCommande', en: 'DevCommande interface' }, category: 'mobile', span: 'wide' },
  { src: '/mediconseil.png', alt: { fr: 'Chatbot MediConseil', en: 'MediConseil chatbot' }, category: 'ia', span: 'tall' },
  { src: '/images/placeholders/gallery-4.svg', alt: { fr: 'Architecture modulaire Laravel', en: 'Modular Laravel architecture' }, category: 'backend', span: 'normal' },
  { src: '/images/placeholders/gallery-5.svg', alt: { fr: 'Application React Native', en: 'React Native application' }, category: 'mobile', span: 'tall' },
  { src: '/images/placeholders/gallery-6.svg', alt: { fr: 'Console d’administration', en: 'Administration console' }, category: 'web', span: 'normal' },
  { src: '/images/placeholders/gallery-7.svg', alt: { fr: 'Pipeline d’intégration IA', en: 'AI integration pipeline' }, category: 'ia', span: 'wide' },
  { src: '/images/placeholders/gallery-8.svg', alt: { fr: 'Schéma de base de données', en: 'Database schema' }, category: 'backend', span: 'tall' },
];

/** Catégories du filtre de la galerie. */
export const galleryCategories = [
  { id: 'all', label: { fr: 'Tous', en: 'All' } },
  { id: 'web', label: { fr: 'Web', en: 'Web' } },
  { id: 'mobile', label: { fr: 'Mobile', en: 'Mobile' } },
  { id: 'backend', label: { fr: 'Backend', en: 'Backend' } },
  { id: 'ia', label: { fr: 'IA', en: 'AI' } },
] as const;
