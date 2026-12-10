/** Identité, navigation et coordonnées —source de vérité du site. */
export const site = {
  name: 'Mansour Touré',
  shortName: 'M. TOURE',
  initials: 'MT',
  role: {
    fr: 'Développeur Web Full Stack · PHP/Laravel & React',
    en: 'Full Stack Web Developer · PHP/Laravel & React',
  },
  logoText: {
    fr: 'MANSOUR TOURE',
    en: 'MANSOUR TOURE',
  },
  description: {
    fr: 'Mansour Touré, développeur web full stack basé à Abomey-Calavi au Bénin. Spécialisé PHP/Laravel et React, je conçois des APIs REST, des applications web et mobiles et des interfaces durables.',
    en: 'Mansour Touré, full stack web developer based in Abomey-Calavi, Benin. Specialised in PHP/Laravel and React, I build REST APIs, web and mobile applications and interfaces built to last.',
  },
  email: 'mansouroutoures@gmail.com',
  phone: '01 58 82 16 92',
  phoneHref: 'tel:+2290158821692',
  whatsapp: 'https://wa.me/2290158821692',
  linkedin:
    'https://www.linkedin.com/in/mansourou-tour%C3%A9-souleymane-093ab3383/',
  tiktok: 'https://www.tiktok.com/@mansourtoure03',
  facebook: 'https://www.facebook.com/profile.php?id=61597312266075',
  github: 'https://github.com/ToureMansour',
  location: {
    fr: 'Abomey-Calavi Gbétagbo, Bénin',
    en: 'Abomey-Calavi Gbetagbo, Benin',
  },
  cv: '/CV_Souleymane_Toure.pdf',
  logo: '/logo.png',
  profile: '/profile.png',
  profileHome: '/profile 3.jpeg',
  profileAbout: '/profile 2.png',
  availability: {
    fr: 'Disponible pour de nouveaux projets',
    en: 'Available for new projects',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/ToureMansour' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mansourou-tour%C3%A9-souleymane-093ab3383/' },
    { label: 'WhatsApp', href: 'https://wa.me/2290158821692' },
    { label: 'Email', href: 'mailto:mansouroutoures@gmail.com' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@mansourtoure03' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597312266075' },
  ],
} as const;

/** Chiffres animés des sections « team » et « about ». */
export const stats = [
  { value: 3, suffix: '+', label: { fr: 'Années d’expérience', en: 'Years of experience' } },
  { value: 20, suffix: '+', label: { fr: 'Technologies maîtrisées', en: 'Mastered technologies' } },
  { value: 15, suffix: '+', label: { fr: 'Projets réalisés', en: 'Projects delivered' } },
] as const;

/** Les 6 services proposés (aperçu sur l'accueil + page Services + détail). */
export const services = [
  {
    slug: 'api-backend',
    title: { fr: 'Développement API & Backend', en: 'API & Backend Development' },
    text: {
      fr: 'APIs REST Laravel et Node.js, authentification, files de messages et documentation OpenAPI.',
      en: 'Laravel and Node.js REST APIs, authentication, queues and OpenAPI documentation.',
    },
    icon: 'server' as const,
    intro: {
      fr: 'Une API claire, documentée et testée, pensée pour être consommée par vos applications web, mobiles ou partenaires. Je conçois le modèle de données et les routes autour de votre métier, pas l’inverse.',
      en: 'A clear, documented and tested API designed to be consumed by your web, mobile or partner applications. I design the data model and routes around your business, not the other way around.',
    },
    offerings: [
      { fr: 'APIs REST Laravel et Node.js', en: 'Laravel and Node.js REST APIs' },
      { fr: 'Authentification et gestion des rôles', en: 'Authentication and role management' },
      { fr: 'Files de messages et tâches planifiées', en: 'Queues and scheduled tasks' },
      { fr: 'Documentation OpenAPI et tests automatisés', en: 'OpenAPI documentation and automated tests' },
    ],
    process: [
      { fr: 'Cadrage des besoins et du modèle de données', en: 'Scoping of needs and data model' },
      { fr: 'Architecture modulaire et schéma d’API', en: 'Modular architecture and API schema' },
      { fr: 'Développement par itérations testées', en: 'Development in tested iterations' },
      { fr: 'Documentation, déploiement et transfert', en: 'Documentation, deployment and handover' },
    ],
    requirements: [
      { fr: 'Description des fonctionnalités attendues', en: 'Description of expected features' },
      { fr: 'Accès aux systèmes existants en cas de reprise', en: 'Access to existing systems when taking over' },
      { fr: 'Accès à l’hébergement ou au serveur cible', en: 'Access to hosting or the target server' },
    ],
    pricing: {
      fr: 'À partir de 250 000 FCFA, devis ferme après cadrage.',
      en: 'From 250,000 XOF, fixed quote after scoping.',
    },
    duration: {
      fr: '2 à 6 semaines selon le périmètre.',
      en: '2 to 6 weeks depending on scope.',
    },
  },
  {
    slug: 'web-mobile',
    title: { fr: 'Applications Web & Mobiles', en: 'Web & Mobile Applications' },
    text: {
      fr: 'Interfaces React, React Native et design systems intuitifs, pensés pour la vitesse et l’accessibilité.',
      en: 'React, React Native interfaces and intuitive design systems built for speed and accessibility.',
    },
    icon: 'mobile' as const,
    intro: {
      fr: 'Des interfaces rapides et accessibles qui donnent envie de rester. Je livre le produit complet : écrans, navigation, intégration API et mise en ligne.',
      en: 'Fast, accessible interfaces people want to stay on. I deliver the complete product: screens, navigation, API integration and release.',
    },
    offerings: [
      { fr: 'Applications web React', en: 'React web applications' },
      { fr: 'Applications mobiles React Native', en: 'React Native mobile apps' },
      { fr: 'Design system et composants réutilisables', en: 'Design system and reusable components' },
      { fr: 'Publication sur les stores', en: 'App store release' },
    ],
    process: [
      { fr: 'Maquettes et parcours utilisateur', en: 'Mockups and user flows' },
      { fr: 'Développement des écrans et de la navigation', en: 'Screen and navigation development' },
      { fr: 'Intégration des APIs et gestion des états', en: 'API integration and state handling' },
      { fr: 'Tests, publication et accompagnement', en: 'Testing, release and support' },
    ],
    requirements: [
      { fr: 'Parcours et fonctionnalités prioritaires', en: 'Priority flows and features' },
      { fr: 'Charte graphique ou logo', en: 'Brand guidelines or logo' },
      { fr: 'Accès aux APIs ou au back-end existant', en: 'Access to existing APIs or backend' },
    ],
    pricing: {
      fr: 'À partir de 350 000 FCFA selon le nombre d’écrans.',
      en: 'From 350,000 XOF depending on the number of screens.',
    },
    duration: {
      fr: '3 à 8 semaines selon le périmètre.',
      en: '3 to 8 weeks depending on scope.',
    },
  },
  {
    slug: 'ai',
    title: { fr: 'Intelligence Artificielle', en: 'Artificial Intelligence' },
    text: {
      fr: 'Intégration d’IA dans vos produits : recherche sémantique, recommandation et chatbots métier.',
      en: 'AI integrated into your products: semantic search, recommendation and domain chatbots.',
    },
    icon: 'sparkles' as const,
    intro: {
      fr: 'L’IA là où elle rend vraiment service, jamais comme argument marketing. Je pars de votre modèle de données métier pour construire des réponses utiles et mesurables.',
      en: 'AI where it truly adds value, never as a marketing argument. I start from your business data model to build useful, measurable answers.',
    },
    offerings: [
      { fr: 'Recherche sémantique dans vos contenus', en: 'Semantic search across your content' },
      { fr: 'Recommandation et classification', en: 'Recommendation and classification' },
      { fr: 'Chatbots métier reliés à vos données', en: 'Domain chatbots connected to your data' },
      { fr: 'Mesure de la qualité et du taux de reprise', en: 'Quality and override-rate measurement' },
    ],
    process: [
      { fr: 'Analyse des données disponibles', en: 'Analysis of available data' },
      { fr: 'Choix du modèle et prototypage', en: 'Model selection and prototyping' },
      { fr: 'Intégration dans l’application', en: 'Integration into the application' },
      { fr: 'Évaluation et ajustements', en: 'Evaluation and tuning' },
    ],
    requirements: [
      { fr: 'Accès à un jeu de données ou à des exemples', en: 'Access to a dataset or examples' },
      { fr: 'Objectifs métier et critères de réussite', en: 'Business goals and success criteria' },
      { fr: 'Budget pour les services de modèles', en: 'Budget for model services' },
    ],
    pricing: {
      fr: 'Sur devis selon le volume de données et l’usage.',
      en: 'Custom quote depending on data volume and usage.',
    },
    duration: {
      fr: '2 à 5 semaines pour un premier prototype.',
      en: '2 to 5 weeks for a first prototype.',
    },
  },
  {
    slug: 'site-vitrine',
    title: { fr: 'Site Vitrine', en: 'Showcase Website' },
    text: {
      fr: 'Sites rapides et élégants pour présenter votre activité, vos services et générer des contacts.',
      en: 'Fast, elegant websites to present your business, services and generate leads.',
    },
    icon: 'globe' as const,
    intro: {
      fr: 'Votre vitrine en ligne doit rassurer en quelques secondes. Je construis un site clair, rapide et optimisé pour le référencement, avec un formulaire de contact qui fonctionne.',
      en: 'Your online showcase must build trust in seconds. I build a clear, fast, SEO-friendly site with a contact form that works.',
    },
    offerings: [
      { fr: 'Site one-page ou multipage', en: 'One-page or multi-page website' },
      { fr: 'Optimisation SEO de base', en: 'Basic SEO optimisation' },
      { fr: 'Formulaire de contact', en: 'Contact form' },
      { fr: 'Hébergement et nom de domaine', en: 'Hosting and domain name' },
    ],
    process: [
      { fr: 'Collecte des contenus et du positionnement', en: 'Content and positioning gathering' },
      { fr: 'Maquette et validation', en: 'Mockup and approval' },
      { fr: 'Intégration responsive', en: 'Responsive build' },
      { fr: 'Mise en ligne et formation', en: 'Launch and training' },
    ],
    requirements: [
      { fr: 'Logo, textes et photos', en: 'Logo, copy and photos' },
      { fr: 'Liste des pages et services', en: 'List of pages and services' },
      { fr: 'Nom de domaine souhaité', en: 'Desired domain name' },
    ],
    pricing: {
      fr: 'À partir de 150 000 FCFA pour un site vitrine.',
      en: 'From 150,000 XOF for a showcase site.',
    },
    duration: {
      fr: '1 à 3 semaines.',
      en: '1 to 3 weeks.',
    },
  },
  {
    slug: 'ecommerce',
    title: { fr: 'Site E-commerce', en: 'E-commerce Website' },
    text: {
      fr: 'Boutique en ligne complète : catalogue, panier, paiement mobile money et gestion des commandes.',
      en: 'Complete online store: catalogue, cart, mobile money payment and order management.',
    },
    icon: 'cart' as const,
    intro: {
      fr: 'Une boutique simple à gérer au quotidien et rassurante pour vos clients. Du catalogue au paiement, en passant par le suivi des commandes et des stocks.',
      en: 'A store that is simple to manage day to day and reassuring for your customers. From catalogue to payment, including order and stock tracking.',
    },
    offerings: [
      { fr: 'Catalogue et panier', en: 'Catalogue and cart' },
      { fr: 'Paiement Mobile Money et carte', en: 'Mobile Money and card payment' },
      { fr: 'Gestion des commandes et des stocks', en: 'Order and stock management' },
      { fr: 'Tableau de bord administrateur', en: 'Admin dashboard' },
    ],
    process: [
      { fr: 'Structuration du catalogue', en: 'Catalogue structuring' },
      { fr: 'Parcours d’achat et paiement', en: 'Purchase and payment flow' },
      { fr: 'Espace de gestion et tests', en: 'Management area and testing' },
      { fr: 'Mise en ligne et accompagnement', en: 'Launch and support' },
    ],
    requirements: [
      { fr: 'Liste des produits avec photos et prix', en: 'Product list with photos and prices' },
      { fr: 'Moyen de paiement souhaité', en: 'Desired payment method' },
      { fr: 'Informations de livraison', en: 'Delivery information' },
    ],
    pricing: {
      fr: 'À partir de 450 000 FCFA selon le catalogue.',
      en: 'From 450,000 XOF depending on the catalogue.',
    },
    duration: {
      fr: '4 à 8 semaines.',
      en: '4 to 8 weeks.',
    },
  },
  {
    slug: 'maintenance',
    title: { fr: 'Maintenance & Support', en: 'Maintenance & Support' },
    text: {
      fr: 'Suivi, corrections et évolutions de votre site ou application après la mise en production.',
      en: 'Monitoring, fixes and improvements for your site or app after launch.',
    },
    icon: 'wrench' as const,
    intro: {
      fr: 'Un produit vivant demande des soins. Je prends en charge les corrections, les mises à jour de sécurité et les petites évolutions, avec un point régulier sur les priorités.',
      en: 'A living product needs care. I handle fixes, security updates and small improvements, with a regular review of priorities.',
    },
    offerings: [
      { fr: 'Corrections de bugs', en: 'Bug fixes' },
      { fr: 'Mises à jour de sécurité', en: 'Security updates' },
      { fr: 'Sauvegardes et supervision', en: 'Backups and monitoring' },
      { fr: 'Évolutions mensuelles', en: 'Monthly improvements' },
    ],
    process: [
      { fr: 'Audit rapide de l’existant', en: 'Quick audit of the existing product' },
      { fr: 'Priorisation des corrections', en: 'Prioritisation of fixes' },
      { fr: 'Interventions planifiées', en: 'Scheduled work' },
      { fr: 'Rapport et suivi mensuel', en: 'Monthly report and follow-up' },
    ],
    requirements: [
      { fr: 'Accès au code et à l’hébergement', en: 'Access to code and hosting' },
      { fr: 'Liste des problèmes constatés', en: 'List of known issues' },
      { fr: 'Canal de communication pour les urgences', en: 'Communication channel for emergencies' },
    ],
    pricing: {
      fr: 'À partir de 50 000 FCFA par mois.',
      en: 'From 50,000 XOF per month.',
    },
    duration: {
      fr: 'Contrat mensuel, sans engagement de durée.',
      en: 'Monthly contract, no long-term commitment.',
    },
  },
] as const;

/** Les 3 étapes de « Our Work Procedure ». L’étape du milieu est mise en avant. */
export const procedure = [
  {
    step: '01',
    title: { fr: 'Découverte & cadrage', en: 'Discovery & scoping' },
    text: {
      fr: 'Atelier de cadrage, audit de l’existant, storytelling produit et backlog priorisé avant la première ligne de code.',
      en: 'Scoping workshop, existing system audit, product storytelling and a prioritised backlog before the first line of code.',
    },
    icon: 'search' as const,
  },
  {
    step: '02',
    title: { fr: 'Architecture & design', en: 'Architecture & design' },
    text: {
      fr: 'Architecture modulaire, schéma de données, maquettes haute-fidélité et design system. La décision la plus rentable se prend ici.',
      en: 'Modular architecture, data model, high-fidelity mockups and design system. The most profitable decision is made here.',
    },
    icon: 'layers' as const,
  },
  {
    step: '03',
    title: { fr: 'Développement & livraison', en: 'Build & delivery' },
    text: {
      fr: 'Développement itératif, tests automatisés, revue de code, mise en production et transfert de compétences.',
      en: 'Iterative development, automated tests, code review, deployment and knowledge transfer.',
    },
    icon: 'code' as const,
  },
] as const;
