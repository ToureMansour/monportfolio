import type { Variants } from 'motion/react';

/** Easing maison, easeOutExpo adouci. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IO = [0.65, 0, 0.35, 1] as const;

/** Vue par défaut : déclenche une seule fois, un peu avant l'entrée dans l'écran. */
export const viewportOnce = { once: true, margin: '-80px' } as const;
export const viewportOnceLoose = { once: true, margin: '-40px' } as const;

/* ------------------------------------------------------------------ */
/* Reveal : fade-up standard (titres, paragraphes, images)             */
/* ------------------------------------------------------------------ */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: EASE } },
};

/* ------------------------------------------------------------------ */
/* Conteneurs : stagger pour les grilles, étapes et cartes             */
/* ------------------------------------------------------------------ */
export const stagger = (staggerChildren = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/* ------------------------------------------------------------------ */
/* Titres : révélation ligne par ligne via masque + slide-up           */
/* ------------------------------------------------------------------ */
export const maskLine: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: EASE } },
};

export const maskContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

/* ------------------------------------------------------------------ */
/* Images : révélation par masque (clip-path) + zoom                   */
/* ------------------------------------------------------------------ */
export const maskReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  show: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 1.1, ease: EASE },
  },
};

export const maskRevealVertical: Variants = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  show: {
    clipPath: 'inset(0% 0 0 0)',
    transition: { duration: 1.1, ease: EASE },
  },
};

/* ------------------------------------------------------------------ */
/* Transitions de page (route)                                        */
/* ------------------------------------------------------------------ */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: { duration: 0.28, ease: EASE_IO },
  },
};

/** Rideau sombre qui balaie l'écran entre deux pages. */
export const curtainVariants: Variants = {
  initial: { scaleY: 1 },
  animate: { scaleY: 0, transition: { duration: 0.55, ease: EASE, delay: 0.05 } },
  exit: { scaleY: 0, transition: { duration: 0.45, ease: EASE } },
};
