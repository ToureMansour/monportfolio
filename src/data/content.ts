import { site } from './site';
import type {
  L,
  Project,
  SkillGroup,
  ExperienceEntry,
  EducationEntry,
  Testimonial,
  GalleryItem,
  TeamMember,
} from './types';

/* ------------------------------------------------------------------ */
/* Projets — contenu conservé depuis l'ancienne version du site        */
/* ------------------------------------------------------------------ */
export const projects: Project[] = [
  {
    slug: 'gesteo',
    title: { fr: 'Gestéo', en: 'Gestéo' },
    category: { fr: 'Laravel · Gestion pour PME', en: 'Laravel · SME management' },
    summary: {
      fr: 'Application de gestion pour commerçants et PME : ventes, dépenses, devis, factures, clients et stock réunis au même endroit. En F CFA, sur téléphone et ordinateur.',
      en: 'Management app for shopkeepers and SMEs: sales, expenses, quotes, invoices, clients and stock in one place. In CFA francs, on phone and desktop.',
    },
    bullets: [
      { fr: 'Tableau de bord : revenus, dépenses et bénéfice', en: 'Dashboard: revenue, expenses and profit' },
      { fr: 'Devis transformé en facture PDF en un clic', en: 'Quotes turned into PDF invoices in one click' },
      { fr: 'Relance des impayés par WhatsApp', en: 'Unpaid invoice reminders over WhatsApp' },
      { fr: 'Stock mis à jour à chaque facture, accès limités pour les vendeurs', en: 'Stock updated with each invoice, restricted access for sales staff' },
    ],
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'Vite', 'PWA'],
    image: '/gesteo.png',
    link: 'https://gesteo.hkfstaff.com/',
    year: '2026',
    client: { fr: 'HKF STAFF', en: 'HKF STAFF' },
    tags: ['web', 'mobile'],
    gallery: true,
  },
  {
    slug: 'damier',
    title: { fr: 'Damier', en: 'Damier' },
    category: { fr: 'Laravel · QR codes', en: 'Laravel · QR codes' },
    summary: {
      fr: 'Générateur de QR codes gratuit et sans inscription : lien, Wi-Fi, WhatsApp, réseaux sociaux, vidéo, carte de visite. Personnalisable avec son logo et ses couleurs.',
      en: 'Free QR code generator with no signup: link, Wi-Fi, WhatsApp, social networks, video, business card. Customisable with your own logo and colours.',
    },
    bullets: [
      { fr: 'Seize types de contenu, du lien à l’avis client', en: 'Sixteen content types, from links to customer reviews' },
      { fr: 'Logo et couleurs personnalisables', en: 'Custom logo and colours' },
      { fr: 'Export en PNG, JPG, SVG et PDF', en: 'PNG, JPG, SVG and PDF export' },
      { fr: 'Avec un compte : lien modifiable après impression et suivi des scans', en: 'With an account: editable link after printing and scan tracking' },
    ],
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'Vite', 'PWA'],
    image: '/damier.png',
    link: 'https://damier.hkfstaff.com/',
    year: '2026',
    client: { fr: 'HKF STAFF', en: 'HKF STAFF' },
    tags: ['web', 'mobile'],
    gallery: true,
  },
  {
    slug: 'badiru',
    title: { fr: 'Badiru', en: 'Badiru' },
    category: { fr: 'React · IA · PWA', en: 'React · AI · PWA' },
    summary: {
      fr: 'Coach de drague propulsé par l’IA. On colle sa discussion ou une capture d’écran : Badiru analyse les signaux d’intérêt, propose la meilleure réponse et dit quand proposer un rendez-vous.',
      en: 'AI-powered dating coach. Paste a chat or a screenshot: Badiru reads the interest signals, suggests the best reply and tells you when to ask for a date.',
    },
    bullets: [
      { fr: 'Analyse de captures et de discussions par IA', en: 'AI analysis of screenshots and chats' },
      { fr: 'Réponse suggérée et plan pour décrocher le date', en: 'Suggested reply and a plan to land the date' },
      { fr: 'Fiche mémoire par personne, mise à jour après chaque analyse', en: 'Per-person memory card updated after each analysis' },
      { fr: 'PWA installable : partage de capture depuis la galerie, thème clair/sombre', en: 'Installable PWA: share screenshots from the gallery, light/dark theme' },
    ],
    stack: ['React', 'Vite', 'PWA', 'IA', 'API REST'],
    image: '/badiru.png',
    link: 'https://badiru.hkfstaff.com/',
    year: '2026',
    client: { fr: 'Projet personnel', en: 'Personal project' },
    tags: ['ia', 'web', 'mobile'],
    gallery: true,
  },
  {
    slug: 'alldown',
    title: { fr: 'AllDown', en: 'AllDown' },
    category: { fr: 'Next.js · Téléchargement média', en: 'Next.js · Media downloader' },
    summary: {
      fr: 'Téléchargeur de vidéos et de photos à partir d’un simple lien. L’extraction démarre automatiquement au collage, sans inscription ni filigrane.',
      en: 'Video and photo downloader from a single link. Extraction starts automatically on paste, with no signup and no watermark.',
    },
    bullets: [
      { fr: 'Extraction automatique au collage du lien', en: 'Automatic extraction when a link is pasted' },
      { fr: 'Prise en charge des vidéos et des photos', en: 'Support for videos and photos' },
      { fr: 'Sans inscription et sans filigrane', en: 'No signup and no watermark' },
      { fr: 'Traitement des liens publics uniquement', en: 'Public links only' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    image: '/alldown.png',
    link: 'https://alldown-two.vercel.app/',
    year: '2026',
    client: { fr: 'Projet personnel', en: 'Personal project' },
    tags: ['web'],
    gallery: true,
  },
  {
    slug: 'dossy',
    title: { fr: 'Dossy', en: 'Dossy' },
    category: { fr: 'React · Gestion de dépenses', en: 'React · Expense management' },
    summary: {
      fr: 'Application de gestion des dépenses au quotidien : suivi des achats, catégories, budgets et visualisation claire de l’équilibre financier.',
      en: 'Everyday expense management app: track purchases, categories, budgets and get a clear view of your financial balance.',
    },
    bullets: [
      { fr: 'Ajout et suivi des dépenses', en: 'Add and track expenses' },
      { fr: 'Catégorisation et budgets', en: 'Categories and budgets' },
      { fr: 'Vue synthétique des dépenses', en: 'Clear spending overview' },
      { fr: 'Interface responsive et rapide', en: 'Fast responsive interface' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    image: '/dossy.png',
    link: 'http://dossy-sigma.vercel.app/',
    year: '2026',
    client: { fr: 'Projet personnel', en: 'Personal project' },
    tags: ['web'],
    gallery: true,
  },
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
    tags: ['web'],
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
    tags: ['ia', 'web'],
    gallery: true,
  },
  {
    slug: 'leo_market',
    title: { fr: 'Leo Market', en: 'Leo Market' },
    category: { fr: 'React · Friperie & e‑commerce', en: 'React · Fashion & e‑commerce' },
    summary: {
      fr: 'Boutique en ligne de friperie 1er choix et vêtements neufs à Calavi : catalogue par catégories, panier et commande via WhatsApp.',
      en: 'Online store for first-choice second-hand and new clothing in Calavi: category catalogue, cart and WhatsApp ordering.',
    },
    bullets: [
      { fr: 'Catalogue par catégories (Lacoste, t-shirts, cargos, joggings…)', en: 'Catalogue by category (Lacoste, t-shirts, cargos, joggers…)' },
      { fr: 'Panier et commande via WhatsApp', en: 'Cart and WhatsApp ordering' },
      { fr: 'Interface responsive et rapide', en: 'Fast responsive interface' },
      { fr: 'Déploiement sur Vercel', en: 'Deployed on Vercel' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    image: '/leo_market.png',
    link: 'https://leo-market.vercel.app/',
    year: '2025',
    client: { fr: 'Projet personnel', en: 'Personal project' },
    tags: ['web'],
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
    skills: ['React.js', 'React Native', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: { fr: 'Backend', en: 'Backend' },
    icon: 'server',
    skills: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'Java', 'Spring Boot'],
  },
  {
    title: { fr: 'Données & API', en: 'Data & API' },
    icon: 'cpu',
    skills: [
      'MySQL',
      'PostgreSQL',
      'SQL Server',
      'API REST',
      'Architecture en couches',
      'Controller–Service–Repository',
    ],
  },
  {
    title: { fr: 'Outils & DevOps', en: 'Tools & DevOps' },
    icon: 'wrench',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'CI/CD',
      'Postman',
      'VS Code',
      'Slack',
      'Jira',
      'Trello',
      'Méthodes agiles',
      'Tests & revues de code',
      'Documentation technique',
      'Assistants IA',
    ],
  },
];

export const vision = {
  title: { fr: 'Vision technique', en: 'Technical vision' },
  text: {
    fr: 'Développeur web full stack spécialisé PHP/Laravel et React, je privilégie des architectures en couches, testables et évolutives. J’utilise aussi les assistants IA pour accélérer le développement, toujours avec relecture et validation du code produit.',
    en: 'Full stack web developer specialised in PHP/Laravel and React, I favour layered, testable and scalable architectures. I also use AI assistants to speed up development, always reviewing and validating the generated code.',
  },
};

/* ------------------------------------------------------------------ */
/* Parcours — repris de l’ancienne section Experience                  */
/* ------------------------------------------------------------------ */
export const experience: ExperienceEntry[] = [
  {
    role: { fr: 'Développeur Web PHP/Laravel', en: 'PHP/Laravel Web Developer' },
    company: { fr: 'IWAJU TECH — Calavi', en: 'IWAJU TECH — Calavi' },
    period: { fr: 'Juin 2025 — Octobre 2026', en: 'June 2025 — October 2026' },
    points: [
      {
        fr: 'Développement et maintenance corrective et évolutive d’applications web avec Laravel.',
        en: 'Development and corrective/evolutionary maintenance of Laravel web applications.',
      },
      {
        fr: 'Conception, développement et intégration d’APIs REST.',
        en: 'Design, development and integration of REST APIs.',
      },
      {
        fr: 'Analyse et correction d’anomalies, amélioration des performances.',
        en: 'Bug analysis and fixes, performance improvements.',
      },
      {
        fr: 'Travail sur MySQL, PostgreSQL et SQL Server, avec Git/GitHub en équipe.',
        en: 'Work with MySQL, PostgreSQL and SQL Server, using Git/GitHub in a team.',
      },
      {
        fr: 'Participation aux tests, revues de code, déploiements et documentation technique.',
        en: 'Testing, code reviews, deployments and technical documentation.',
      },
    ],
  },
  {
    role: { fr: 'Développeur Web & Mobile', en: 'Web & Mobile Developer' },
    company: { fr: 'Indépendant — projets personnels', en: 'Freelance — personal projects' },
    period: { fr: '2024 — Présent', en: '2024 — Present' },
    points: [
      {
        fr: 'Conception de produits web avec React, TypeScript et Tailwind CSS.',
        en: 'Web product design with React, TypeScript and Tailwind CSS.',
      },
      {
        fr: 'Développement d’APIs et d’applications mobiles avec React Native.',
        en: 'API and mobile app development with React Native.',
      },
      {
        fr: 'Mise en ligne, documentation et accompagnement des utilisateurs.',
        en: 'Deployment, documentation and user support.',
      },
    ],
  },
];

export const education: EducationEntry[] = [
  {
    degree: { fr: 'Licence en Informatique', en: 'Bachelor in Computer Science' },
    field: { fr: 'Systèmes informatiques et logiciels', en: 'Computer systems and software' },
    school: { fr: 'ESM Bénin — Calavi', en: 'ESM Benin — Calavi' },
    year: '2025',
  },
  {
    degree: { fr: 'Formation en Développement Web', en: 'Web Development Training' },
    field: { fr: 'Développement web full stack', en: 'Full stack web development' },
    school: { fr: 'MEGATECH — Vedoko', en: 'MEGATECH — Vedoko' },
    year: '2024',
  },
  {
    degree: { fr: 'Baccalauréat Série D', en: 'Baccalaureate — Science D' },
    field: { fr: 'Sciences', en: 'Sciences' },
    school: { fr: 'AGASSA-GODOMEY', en: 'AGASSA-GODOMEY' },
    year: '2021',
  },
];

export const languages = [
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'Courant', en: 'Fluent' } },
  { name: { fr: 'Fon', en: 'Fon' }, level: { fr: 'Courant', en: 'Fluent' } },
  { name: { fr: 'Peulh', en: 'Fulani' }, level: { fr: 'Courant', en: 'Fluent' } },
] as const;

export const interests = [
  { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
  { fr: 'Nouvelles technologies', en: 'New technologies' },
  { fr: 'Football', en: 'Football' },
  { fr: 'Mangas et animés', en: 'Manga and anime' },
] as const;

export const featuredContent: { title: L; href: string; platform: string; image: string }[] = [
  {
    title: { fr: 'IA et cybersécurité', en: 'AI and cybersecurity' },
    href: 'https://lnkd.in/p/dvC2pXKu',
    platform: 'LinkedIn',
    image: '/content/linkedin-1.jpg',
  },
  {
    title: { fr: 'GitHub, IA et DevOps', en: 'GitHub, AI and DevOps' },
    href: 'https://lnkd.in/p/dQczX6SA',
    platform: 'LinkedIn',
    image: '/content/linkedin-2.jpg',
  },
  {
    title: { fr: 'JavaScript, IndexedDB et SQLite', en: 'JavaScript, IndexedDB and SQLite' },
    href: 'https://lnkd.in/p/dp9SWaNG',
    platform: 'LinkedIn',
    image: '/content/linkedin-3.jpg',
  },
  {
    title: { fr: 'Sécurité applicative et IA', en: 'Application security and AI' },
    href: 'https://www.tiktok.com/@mansourtoure03/photo/7699151953846357249?is_from_webapp=1&sender_device=pc&web_id=7699150957510952469',
    platform: 'TikTok',
    image: '/content/tiktok-1.jpg',
  },
  {
    title: { fr: 'Du CSS sans JavaScript', en: 'CSS without JavaScript' },
    href: 'https://www.tiktok.com/@mansourtoure03/photo/7699871434167913749?is_from_webapp=1&sender_device=pc&web_id=7699150957510952469',
    platform: 'TikTok',
    image: '/content/tiktok-2.jpg',
  },
  {
    title: { fr: 'Mise à jour de sécurité PHP', en: 'PHP security update' },
    href: 'https://www.tiktok.com/@mansourtoure03/photo/7703509880056990997?is_from_webapp=1&sender_device=pc&web_id=7699150957510952469',
    platform: 'TikTok',
    image: '/content/tiktok-3.jpg',
  },
];

/* ------------------------------------------------------------------ */
/* Témoignages                                                        */
/* ------------------------------------------------------------------ */
export const testimonials: Testimonial[] = [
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
    role: { fr: 'Développeur Full Stack · PHP/Laravel & React', en: 'Full Stack Developer · PHP/Laravel & React' },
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
];

/* ------------------------------------------------------------------ */
/* Galerie — mélange captures réelles + visuels de remplacement         */
/* ------------------------------------------------------------------ */
export const gallery: GalleryItem[] = [
  { src: '/gesteo.png', alt: { fr: 'Gestéo, gestion pour commerçants', en: 'Gestéo, management for shopkeepers' }, category: 'web', span: 'normal' },
  { src: '/damier.png', alt: { fr: 'Damier, générateur de QR codes', en: 'Damier, QR code generator' }, category: 'web', span: 'normal' },
  { src: '/badiru.png', alt: { fr: 'Badiru, coach de drague IA', en: 'Badiru, AI dating coach' }, category: 'ia', span: 'tall' },
  { src: '/images/placeholders/gallery-2.svg', alt: { fr: 'Design system React', en: 'React design system' }, category: 'web', span: 'wide' },
  { src: '/portfolio.png', alt: { fr: 'Page d’accueil du portfolio', en: 'Portfolio home page' }, category: 'web', span: 'normal' },
  { src: '/devcommande.png', alt: { fr: 'Interface DevCommande', en: 'DevCommande interface' }, category: 'mobile', span: 'wide' },
  { src: '/leo_market.png', alt: { fr: 'Boutique en ligne Leo Market', en: 'Leo Market online store' }, category: 'web', span: 'tall' },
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
