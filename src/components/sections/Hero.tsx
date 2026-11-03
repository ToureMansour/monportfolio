import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useRef, type Key } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { HexImage } from '../ui/HexImage';

type Props = {
  /** Lignes du titre, révélées lettre par lettre. */
  titleLines: string[];
  text: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  /** Cible du bouton secondaire ; par défaut un e-mail. */
  secondaryHref?: string;
  /** Force le téléchargement sur le bouton secondaire (CV, PDF). */
  secondaryDownload?: boolean;
  scrollLabel?: string;
  className?: string;
};

/** Retourne une ligne "lettre par lettre" pour la révélation du hero. */
function AnimatedLine({
  text,
  delay = 0,
  className,
}: {
  text: string;
  delay?: number;
  className?: string;
  key?: Key;
}) {
  return (
    <span className="block overflow-hidden pb-[0.06em]" aria-hidden>
      <motion.span
        className={cn('flex flex-wrap', className)}
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.022, delayChildren: delay } } }}
      >
        {Array.from(text).map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              show: { y: '0%', opacity: 1, transition: { duration: 0.85, ease: EASE } },
            }}
          >
            {char === ' ' ? ' ' : char}
          </motion.span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Hero plein écran de la Home : fond sombre avec zoom lent (Ken Burns),
 * parallaxe au scroll, titre en capitales révélé lettre par lettre,
 * et une grande image hexagonale à droite.
 */
export function Hero({
  titleLines,
  text,
  primaryLabel,
  primaryTo,
    secondaryLabel,
    secondaryHref,
    secondaryDownload,
    scrollLabel,
    className,
  }: Props) {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '34%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className={cn('relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink', className)}
    >
      {/* Fond : motif + dégradés d'accent, Ken Burns lent */}
      <motion.div className="absolute inset-0 -z-20" style={{ y: bgY }}>
        <motion.div
          className="absolute inset-[-12%]"
          animate={{ scale: [1, 1.09, 1], rotate: [0, 1.2, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            className="size-full"
            style={{
              backgroundImage:
                'url(/images/placeholders/banner.svg), radial-gradient(circle at 72% 28%, rgba(166,93,55,0.4), transparent 58%), radial-gradient(circle at 18% 78%, rgba(166,93,55,0.18), transparent 55%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Voile sombre pour le contraste du texte */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(26,26,26,0.96)_0%,rgba(26,26,26,0.82)_45%,rgba(26,26,26,0.5)_100%)]"
      />
      {/* Grille discrète */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 50% 40%, black, transparent 72%)',
        }}
      />

      <motion.div className="container-x grid items-center gap-14 py-32 sm:py-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:py-40" style={{ y: contentY, opacity: fade }}>
        {/* Colonne texte */}
        <div>
          <motion.p
            className="eyebrow eyebrow-light mb-7"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          >
            {t(site.availability)}
          </motion.p>

          <h1 className="font-display text-[clamp(2.1rem,1rem+5.4vw,4.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-white">
            {titleLines.map((line, i) => (
              <AnimatedLine key={line + i} text={line} delay={0.28 + i * 0.14} />
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-[46ch] text-[0.9375rem] leading-[1.85] text-white/62"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.85 }}
          >
            {text}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1 }}
          >
            <Link
              to={primaryTo}
              className="group/cta relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-white/20 px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent hover:before:scale-x-100"
            >
              <span className="relative z-10">{primaryLabel}</span>
              <ArrowUpRight
                aria-hidden
                className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                strokeWidth={1.8}
              />
            </Link>

            {secondaryLabel ? (
              <a
                href={secondaryHref ?? `mailto:${site.email}`}
                {...(secondaryDownload ? { download: true } : {})}
                className="inline-flex h-13 items-center justify-center gap-2.5 border border-white/25 px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:border-white hover:text-white"
              >
                {secondaryLabel}
              </a>
            ) : null}
          </motion.div>
        </div>

        {/* Image hexagonale */}
        <motion.div
          className="mx-auto w-full max-w-[19rem] sm:max-w-[23rem] lg:max-w-none"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <HexImage src={site.profile} alt={site.name} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Indicateur de scroll */}
      {scrollLabel ? (
        <motion.a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' });
          }}
          className="group/scroll absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 sm:flex lg:bottom-28"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          aria-label={scrollLabel}
        >
          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.28em] text-white/45 transition-colors duration-300 group-hover/scroll:text-accent">
            {scrollLabel}
          </span>
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="grid size-9 place-items-center border border-white/20 text-white/55 transition-colors duration-300 group-hover/scroll:border-accent group-hover/scroll:text-accent"
          >
            <ArrowDown aria-hidden className="size-4" strokeWidth={1.8} />
          </motion.span>
        </motion.a>
      ) : null}
    </section>
  );
}
