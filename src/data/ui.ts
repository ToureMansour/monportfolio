import type { Lang, L } from './types';

export const LANGUAGES: { code: Lang; label: string; flag: string }[] = [
  { code: 'fr', label: 'FR', flag: 'FR' },
  { code: 'en', label: 'EN', flag: 'EN' },
];

export type UI = {
  nav: { label: L; href: string }[];
  headerCta: L;
  menuOpen: L;
  menuClose: L;
  langLabel: L;
  banner: Record<string, { title: L; text: L; image: string }>;
  cta: { title: L; text: L; button: L };
  ctaNote: L;
  footer: {
    aboutTitle: L;
    aboutText: L;
    navTitle: L;
    contactTitle: L;
    newsletterTitle: L;
    newsletterText: L;
    newsletterPlaceholder: L;
    newsletterSubmit: L;
    newsletterSuccess: L;
    newsletterError: L;
    addressTitle: L;
    address: L;
    phoneTitle: L;
    emailTitle: L;
    quickTitle: L;
    rights: L;
    madeWith: L;
    legal: L[];
  };
  backToTop: L;
  preloader: L;
  common: {
    readMore: L;
    loadMore: L;
    all: L;
    viewProject: L;
    viewAll: L;
    playVideo: L;
    close: L;
    previous: L;
    next: L;
    prevSlide: L;
    nextSlide: L;
    goToSlide: L;
    downloadCv: L;
    contactMe: L;
    scroll: L;
    callNow: L;
    filterBy: L;
    zoomImage: L;
  };
  sections: {
    statsTitle: L;
    procedureTitle: L;
    priorityTitle: L;
    whyTitle: L;
    teamTitle: L;
    galleryTitle: L;
    faqTitle: L;
  };
};

export const ui: Record<Lang, UI> = {
  fr: {
    nav: [
      { label: { fr: 'Accueil', en: 'Home' }, href: '/' },
      { label: { fr: 'À propos', en: 'About Us' }, href: '/about' },
      { label: { fr: 'Services', en: 'Services' }, href: '/services' },
      { label: { fr: 'Projets', en: 'Projects' }, href: '/projects' },
      { label: { fr: 'Contenus', en: 'Content' }, href: '/blog' },
      { label: { fr: 'Contact', en: 'Contact' }, href: '/contact' },
    ],
    headerCta: { fr: 'Me contacter', en: 'Contact me' },
    menuOpen: { fr: 'Ouvrir le menu', en: 'Open menu' },
    menuClose: { fr: 'Fermer le menu', en: 'Close menu' },
    langLabel: { fr: 'Changer de langue', en: 'Change language' },
    banner: {
      about: {
        title: { fr: 'À propos', en: 'About Us' },
        text: {
          fr: 'Développeur web et mobile passionné par des produits numériques propres, rapides et durables.',
          en: 'Web and mobile developer passionate about clean, fast and long-lasting digital products.',
        },
        image: '/images/placeholders/banner.svg',
      },
      services: {
        title: { fr: 'Nos services', en: 'Our Services' },
        text: {
          fr: 'APIs, applications web et mobiles, sites vitrines, e-commerce, IA et maintenance : des solutions adaptées à votre activité.',
          en: 'APIs, web and mobile apps, showcase sites, e-commerce, AI and maintenance: solutions tailored to your business.',
        },
        image: '/images/placeholders/cta-banner.svg',
      },
      projects: {
        title: { fr: 'Projets', en: 'Projects' },
        text: {
          fr: 'Une sélection de plateformes, d’applications web et mobiles et d’outils métiers livrés en production.',
          en: 'A selection of platforms, web and mobile apps and business tools shipped to production.',
        },
        image: '/alldown.png',
      },
      gallery: {
        title: { fr: 'Galerie', en: 'Portfolio Gallery' },
        text: {
          fr: 'Interfaces, architectures et écrans produits conçus et construits de bout en bout.',
          en: 'Interfaces, architectures and product screens designed and built end to end.',
        },
        image: '/images/placeholders/cta-banner.svg',
      },
      contact: {
        title: { fr: 'Contact', en: 'Contact' },
        text: {
          fr: 'Une idée, un projet ou une question ? Écrivez-moi sur WhatsApp ou par e-mail, je réponds sous 24 h.',
          en: 'An idea, a project or a question? Reach me on WhatsApp or by email, I reply within 24 hours.',
        },
        image: '/images/placeholders/cta-banner.svg',
      },
      faq: {
        title: { fr: 'FAQ', en: 'FAQ' },
        text: {
          fr: 'Les questions les plus fréquentes sur ma méthode, ma stack et ma façon de travailler.',
          en: 'The most common questions about my process, my stack and how I work.',
        },
        image: '/images/placeholders/banner.svg',
      },
      blog: {
        title: { fr: 'Contenus', en: 'Content' },
        text: {
          fr: 'Retrouvez mes contenus sur LinkedIn, TikTok et Facebook : projets, astuces de développement et retours d’expérience.',
          en: 'Find my content on LinkedIn, TikTok and Facebook: projects, development tips and field feedback.',
        },
        image: '/portfolio.png',
      },
      post: {
        title: { fr: 'Article', en: 'Single Post' },
        text: {
          fr: 'Un article de fond sur le développement, l’architecture et la performance.',
          en: 'An in-depth article on development, architecture and performance.',
        },
        image: '/images/placeholders/post-hero.svg',
      },
    },
    cta: {
      title: {
        fr: 'Construisons votre prochain projet ensemble',
        en: 'Let us build your next project together',
      },
      text: {
        fr: 'Disponible pour des missions freelance, des collaborations longues durées et des projets full-stack.',
        en: 'Available for freelance missions, long-term collaborations and full-stack projects.',
      },
      button: { fr: 'Démarrer la conversation', en: 'Start the conversation' },
    },
    ctaNote: { fr: 'Réponse sous 24h', en: 'Reply within 24h' },
    footer: {
      aboutTitle: { fr: 'Information', en: 'Information' },
      aboutText: {
        fr: 'Développeur web et mobile basé au Bénin. Je conçois des APIs robustes et des interfaces intuitives, pensées pour durer.',
        en: 'Web and mobile developer based in Benin. I design robust APIs and intuitive interfaces built to last.',
      },
      navTitle: { fr: 'Navigation', en: 'Navigation' },
      contactTitle: { fr: 'Nous contacter', en: 'Contact Us' },
      newsletterTitle: { fr: 'Newsletter', en: 'Newsletter' },
      newsletterText: {
        fr: 'Recevez mes notes techniques une fois par mois. Pas de spam, désinscription en un clic.',
        en: 'Get my technical notes once a month. No spam, unsubscribe in one click.',
      },
      newsletterPlaceholder: { fr: 'Votre adresse email', en: 'Your email address' },
      newsletterSubmit: { fr: "S'inscrire", en: 'Subscribe' },
      newsletterSuccess: {
        fr: 'Merci, votre inscription est enregistrée.',
        en: 'Thanks, your subscription is registered.',
      },
      newsletterError: {
        fr: 'Veuillez saisir une adresse email valide.',
        en: 'Please enter a valid email address.',
      },
      addressTitle: { fr: 'Adresse', en: 'Address' },
      address: { fr: 'Abomey-Calavi Gbétagbo, Bénin', en: 'Abomey-Calavi Gbetagbo, Benin' },
      phoneTitle: { fr: 'Téléphone', en: 'Phone' },
      emailTitle: { fr: 'Email', en: 'Email' },
      quickTitle: { fr: 'Accès rapide', en: 'Quick links' },
      rights: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
      madeWith: { fr: 'Conçu et développé par Mansour Dev', en: 'Designed and developed by Mansour Dev' },
      legal: [],
    },
    backToTop: { fr: 'Retour en haut', en: 'Back to top' },
    preloader: { fr: 'Chargement', en: 'Loading' },
    common: {
      readMore: { fr: 'Lire la suite', en: 'Read more' },
      loadMore: { fr: 'Charger plus', en: 'Load more' },
      all: { fr: 'Tous', en: 'All' },
      viewProject: { fr: 'Voir le projet', en: 'View project' },
      viewAll: { fr: 'Tout voir', en: 'View all' },
      playVideo: { fr: 'Lire la vidéo', en: 'Play video' },
      close: { fr: 'Fermer', en: 'Close' },
      previous: { fr: 'Précédent', en: 'Previous' },
      next: { fr: 'Suivant', en: 'Next' },
      prevSlide: { fr: 'Témoignage précédent', en: 'Previous testimonial' },
      nextSlide: { fr: 'Témoignage suivant', en: 'Next testimonial' },
      goToSlide: { fr: 'Aller au témoignage', en: 'Go to testimonial' },
      downloadCv: { fr: 'Télécharger mon CV', en: 'Download my CV' },
      contactMe: { fr: 'Me contacter', en: 'Contact me' },
      scroll: { fr: 'Explorez', en: 'Explore' },
      callNow: { fr: 'Appelez maintenant', en: 'Call now' },
      filterBy: { fr: 'Filtrer par catégorie', en: 'Filter by category' },
      zoomImage: { fr: 'Agrandir l’image', en: 'Zoom image' },
    },
    sections: {
      statsTitle: { fr: 'Chiffres clés', en: 'Key figures' },
      procedureTitle: { fr: 'Notre méthode de travail', en: 'Our work procedure' },
      priorityTitle: { fr: 'Notre priorité', en: 'Our priority' },
      whyTitle: { fr: 'Pourquoi me choisir', en: 'Why choose me' },
      teamTitle: { fr: 'Nous travaillons en équipe', en: 'We work with team' },
      galleryTitle: { fr: 'Nos réalisations récentes', en: 'Our recent work' },
      faqTitle: { fr: 'Questions fréquentes', en: 'Frequently asked questions' },
    },
  },
  en: {
    nav: [
      { label: { fr: 'Accueil', en: 'Home' }, href: '/' },
      { label: { fr: 'À propos', en: 'About Us' }, href: '/about' },
      { label: { fr: 'Services', en: 'Services' }, href: '/services' },
      { label: { fr: 'Projets', en: 'Projects' }, href: '/projects' },
      { label: { fr: 'Contenus', en: 'Content' }, href: '/blog' },
      { label: { fr: 'Contact', en: 'Contact' }, href: '/contact' },
    ],
    headerCta: { fr: 'Me contacter', en: 'Contact me' },
    menuOpen: { fr: 'Ouvrir le menu', en: 'Open menu' },
    menuClose: { fr: 'Fermer le menu', en: 'Close menu' },
    langLabel: { fr: 'Changer de langue', en: 'Change language' },
    banner: {
      about: {
        title: { fr: 'À propos', en: 'About Us' },
        text: {
          fr: 'Web and mobile developer passionate about clean, fast and long-lasting digital products.',
          en: 'Web and mobile developer passionate about clean, fast and long-lasting digital products.',
        },
        image: '/images/placeholders/banner.svg',
      },
      services: {
        title: { fr: 'Nos services', en: 'Our Services' },
        text: {
          fr: 'APIs, web and mobile apps, showcase sites, e-commerce, AI and maintenance: solutions tailored to your business.',
          en: 'APIs, web and mobile apps, showcase sites, e-commerce, AI and maintenance: solutions tailored to your business.',
        },
        image: '/images/placeholders/cta-banner.svg',
      },
      projects: {
        title: { fr: 'Projets', en: 'Projects' },
        text: {
          fr: 'Une sélection de plateformes, d’applications web et mobiles et d’outils métiers livrés en production.',
          en: 'A selection of platforms, web and mobile apps and business tools shipped to production.',
        },
        image: '/alldown.png',
      },
      gallery: {
        title: { fr: 'Galerie', en: 'Portfolio Gallery' },
        text: {
          fr: 'Interfaces, architectures and product screens designed and built end to end.',
          en: 'Interfaces, architectures and product screens designed and built end to end.',
        },
        image: '/images/placeholders/cta-banner.svg',
      },
      contact: {
        title: { fr: 'Contact', en: 'Contact' },
        text: {
          fr: 'Une idée, un projet ou une question ? Écrivez-moi sur WhatsApp ou par e-mail, je réponds sous 24 h.',
          en: 'An idea, a project or a question? Reach me on WhatsApp or by email, I reply within 24 hours.',
        },
        image: '/images/placeholders/cta-banner.svg',
      },
      faq: {
        title: { fr: 'FAQ', en: 'FAQ' },
        text: {
          fr: 'The most common questions about my process, my stack and how I work.',
          en: 'The most common questions about my process, my stack and how I work.',
        },
        image: '/images/placeholders/banner.svg',
      },
      blog: {
        title: { fr: 'Contenus', en: 'Content' },
        text: {
          fr: 'Retrouvez mes contenus sur LinkedIn, TikTok et Facebook : projets, astuces de développement et retours d’expérience.',
          en: 'Find my content on LinkedIn, TikTok and Facebook: projects, development tips and field feedback.',
        },
        image: '/portfolio.png',
      },
      post: {
        title: { fr: 'Article', en: 'Single Post' },
        text: {
          fr: 'An in-depth article on development, architecture and performance.',
          en: 'An in-depth article on development, architecture and performance.',
        },
        image: '/images/placeholders/post-hero.svg',
      },
    },
    cta: {
      title: {
        fr: 'Construisons votre prochain projet ensemble',
        en: 'Let us build your next project together',
      },
      text: {
        fr: 'Available for freelance missions, long-term collaborations and full-stack projects.',
        en: 'Available for freelance missions, long-term collaborations and full-stack projects.',
      },
      button: { fr: 'Démarrer la conversation', en: 'Start the conversation' },
    },
    ctaNote: { fr: 'Réponse sous 24h', en: 'Reply within 24h' },
    footer: {
      aboutTitle: { fr: 'Information', en: 'Information' },
      aboutText: {
        fr: 'Développeur web full stack basé au Bénin. Je conçois des APIs robustes et des interfaces intuitives, pensées pour durer.',
        en: 'Full stack web developer based in Benin. I design robust APIs and intuitive interfaces built to last.',
      },
      navTitle: { fr: 'Navigation', en: 'Navigation' },
      contactTitle: { fr: 'Nous contacter', en: 'Contact Us' },
      newsletterTitle: { fr: 'Newsletter', en: 'Newsletter' },
      newsletterText: {
        fr: 'Get my technical notes once a month. No spam, unsubscribe in one click.',
        en: 'Get my technical notes once a month. No spam, unsubscribe in one click.',
      },
      newsletterPlaceholder: { fr: 'Votre adresse email', en: 'Your email address' },
      newsletterSubmit: { fr: "S'inscrire", en: 'Subscribe' },
      newsletterSuccess: {
        fr: 'Merci, votre inscription est enregistrée.',
        en: 'Thanks, your subscription is registered.',
      },
      newsletterError: {
        fr: 'Veuillez saisir une adresse email valide.',
        en: 'Please enter a valid email address.',
      },
      addressTitle: { fr: 'Adresse', en: 'Address' },
      address: { fr: 'Abomey-Calavi Gbetagbo, Benin', en: 'Abomey-Calavi Gbetagbo, Benin' },
      phoneTitle: { fr: 'Téléphone', en: 'Phone' },
      emailTitle: { fr: 'Email', en: 'Email' },
      quickTitle: { fr: 'Accès rapide', en: 'Quick links' },
      rights: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
      madeWith: { fr: 'Conçu et développé par Mansour Dev', en: 'Designed and developed by Mansour Dev' },
      legal: [],
    },
    backToTop: { fr: 'Retour en haut', en: 'Back to top' },
    preloader: { fr: 'Chargement', en: 'Loading' },
    common: {
      readMore: { fr: 'Lire la suite', en: 'Read more' },
      loadMore: { fr: 'Charger plus', en: 'Load more' },
      all: { fr: 'Tous', en: 'All' },
      viewProject: { fr: 'Voir le projet', en: 'View project' },
      viewAll: { fr: 'Tout voir', en: 'View all' },
      playVideo: { fr: 'Lire la vidéo', en: 'Play video' },
      close: { fr: 'Fermer', en: 'Close' },
      previous: { fr: 'Précédent', en: 'Previous' },
      next: { fr: 'Suivant', en: 'Next' },
      prevSlide: { fr: 'Témoignage précédent', en: 'Previous testimonial' },
      nextSlide: { fr: 'Témoignage suivant', en: 'Next testimonial' },
      goToSlide: { fr: 'Aller au témoignage', en: 'Go to testimonial' },
      downloadCv: { fr: 'Télécharger mon CV', en: 'Download my CV' },
      contactMe: { fr: 'Me contacter', en: 'Contact me' },
      scroll: { fr: 'Explorez', en: 'Explore' },
      callNow: { fr: 'Appelez maintenant', en: 'Call now' },
      filterBy: { fr: 'Filtrer par catégorie', en: 'Filter by category' },
      zoomImage: { fr: 'Agrandir l’image', en: 'Zoom image' },
    },
    sections: {
      statsTitle: { fr: 'Chiffres clés', en: 'Key figures' },
      procedureTitle: { fr: 'Notre méthode de travail', en: 'Our work procedure' },
      priorityTitle: { fr: 'Notre priorité', en: 'Our priority' },
      whyTitle: { fr: 'Pourquoi me choisir', en: 'Why choose me' },
      teamTitle: { fr: 'Nous travaillons en équipe', en: 'We work with team' },
      galleryTitle: { fr: 'Nos réalisations récentes', en: 'Our recent work' },
      faqTitle: { fr: 'Questions fréquentes', en: 'Frequently asked questions' },
    },
  },
};
