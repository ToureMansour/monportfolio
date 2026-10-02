import { motion, type Variants } from 'motion/react';
import type { ElementType, Key, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import {
  EASE,
  fadeUp,
  maskLine,
  stagger,
  viewportOnce,
} from '../../lib/animations';

type RevealProps = {
  children: ReactNode;
  /** Retard en secondes, pour les cascades manuelles. */
  delay?: number;
  className?: string;
  as?: ElementType;
  /** React 19 n'injecte plus `key` dans les props : on le déclare. */
  key?: Key;
};

/** Fade-up standard : y 40 -> 0, opacité 0 -> 1, 0.8s. */
export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const Comp = motion[as as keyof typeof motion] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Écart entre deux enfants. */
  gap?: number;
  delay?: number;
  as?: ElementType;
  key?: Key;
};

/** Conteneur qui espace ses enfants (grilles, étapes, cartes). */
export function Stagger({
  children,
  className,
  gap = 0.12,
  delay = 0,
  as = 'div',
}: StaggerProps) {
  const Comp = motion[as as keyof typeof motion] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </Comp>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  /** `lift` ajoute un léger décalage vertical à l'entrée. */
  effect?: 'lift' | 'fade' | 'scale';
  as?: ElementType;
  key?: Key;
};

const itemVariants: Record<'lift' | 'fade' | 'scale', Variants> = {
  lift: { hidden: { opacity: 0, y: 34 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } } },
  fade: fadeUp,
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE } },
  },
};

/** Enfant d'un <Stagger>. Ne pas animer si le parent n'anime pas. */
export function StaggerItem({
  children,
  className,
  effect = 'lift',
  as = 'div',
}: StaggerItemProps) {
  const Comp = motion[as as keyof typeof motion] as typeof motion.div;
  return (
    <Comp className={className} variants={itemVariants[effect]}>
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------ */
/* Titres : révélation ligne par ligne (masque + slide-up)             */
/* ------------------------------------------------------------------ */
type MaskLinesProps = {
  /** Chaque entrée du tableau est une ligne masquée. */
  lines: string[];
  className?: string;
  lineClassName?: string;
  /** Durée / décalage entre lignes. */
  gap?: number;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
  key?: Key;
};

/**
 * Chaque ligne est wrappée dans un `overflow-hidden` et glisse du bas.
 * À utiliser pour les titres principaux ; le `aria-label` concatène les
 * lignes pour que les lecteurs d'écran ne lisent pas les coupures.
 */
export function MaskLines({
  lines,
  className,
  lineClassName,
  gap = 0.11,
  delay = 0,
  as = 'h2',
}: MaskLinesProps) {
  const Comp = motion[as];
  return (
    <Comp
      className={cn('flex flex-col', className)}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      aria-label={lines.join(' ')}
    >
      {lines.map((line, i) => (
        <span key={line + i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className={cn('block', lineClassName)} variants={maskLine}>
            {line}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
