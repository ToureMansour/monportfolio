/** Identité, navigation et coordonnées —source de vérité du site. */
export const site = {
  name: 'Mansour Touré',
  shortName: 'M. TOURE',
  initials: 'MT',
  role: {
    fr: 'Développeur Backend Laravel / Node · Web & Mobile',
    en: 'Laravel / Node Backend Developer · Web & Mobile',
  },
  logoText: {
    fr: 'MANSOUR TOURE',
    en: 'MANSOUR TOURE',
  },
  description: {
    fr: 'Mansour Touré, développeur backend Laravel et Node et développeur web et mobile basé à Abomey-Calavi au Bénin. APIs REST, architectures modulaires et applications React Native.',
    en: 'Mansour Touré, Laravel and Node backend developer and web & mobile developer based in Abomey-Calavi, Benin. REST APIs, modular architectures and React Native apps.',
  },
  email: 'mansouroutoures@gmail.com',
  phone: '01 58 82 16 92',
  phoneHref: 'tel:+2290158821692',
  whatsapp: 'https://wa.me/2290158821692',
  linkedin:
    'https://www.linkedin.com/in/mansourou-tour%C3%A9-souleymane-093ab3383/',
  github: 'https://github.com/ToureMansour',
  location: {
    fr: 'Abomey-Calavi Gbétagbo, Bénin',
    en: 'Abomey-Calavi Gbetagbo, Benin',
  },
  cv: '/CV_Souleymane_Toure.pdf',
  profile: '/profile.png',
  availability: {
    fr: 'Disponible pour de nouveaux projets',
    en: 'Available for new projects',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/ToureMansour' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mansourou-tour%C3%A9-souleymane-093ab3383/' },
    { label: 'WhatsApp', href: 'https://wa.me/2290158821692' },
    { label: 'Email', href: 'mailto:mansouroutoures@gmail.com' },
  ],
} as const;

/** Chiffres animés des sections « team » et « about ». */
export const stats = [
  { value: 3, suffix: 'ANS', label: { fr: 'D’expérience cumulée', en: 'Of hands-on experience' } },
  { value: 12, suffix: '+', label: { fr: 'Technologies maîtrisées', en: 'Mastered technologies' } },
  { value: 4, suffix: '+', label: { fr: 'Projets livrés', en: 'Projects delivered' } },
] as const;

/** Les 3 cartes noires de services (Home + page Services). */
export const services = [
  {
    slug: 'api-backend',
    title: { fr: 'Développement API & Backend', en: 'API & Backend Development' },
    text: {
      fr: 'APIs REST Laravel et Node.js, authentification, files de messages et documentation/OpenAPI.',
      en: 'Laravel and Node.js REST APIs, authentication, queues and OpenAPI documentation.',
    },
    icon: 'server' as const,
  },
  {
    slug: 'mobile',
    title: { fr: 'Applications Web & Mobiles', en: 'Web & Mobile Applications' },
    text: {
      fr: 'Interfaces React, React Native et design systems sobres, pensés pour la vitesse et l’accessibilité.',
      en: 'React, React Native interfaces and clean design systems built for speed and accessibility.',
    },
    icon: 'mobile' as const,
  },
  {
    slug: 'ai',
    title: { fr: 'Intelligence Artificielle', en: 'Artificial Intelligence' },
    text: {
      fr: 'Intégration d’IA dans vos produits : recherche sémantique, recommandation et chatbots métier.',
      en: 'AI integrated into your products: semantic search, recommendation and domain chatbots.',
    },
    icon: 'sparkles' as const,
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
