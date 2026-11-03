import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';
import { SectionHeading } from '../ui/SectionHeading';

type Props = {
  eyebrow: L;
  titleLines: string[];
  text: L;
  button: L;
  /** Route interne (`/about`) ou URL externe / `mailto:`. */
  buttonHref: string;
  className?: string;
  firstImage?: string;
  firstImageAlt?: L;
  secondImage?: string;
  secondImageAlt?: L;
};

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//');

/**
 * Section « priorité » : texte + bouton à gauche, deux images
 * qui se chevauchent en décalé à droite.
 */
export function PrioritySection({
  eyebrow,
  titleLines,
  text,
  button,
  buttonHref,
  className,
  firstImage = '/images/placeholders/about-2.svg',
  firstImageAlt = { fr: 'Capture d’interface', en: 'Interface screenshot' },
  secondImage = '/images/placeholders/about-3.svg',
  secondImageAlt = { fr: 'Architecture technique', en: 'Technical architecture' },
}: Props) {
  const { t } = useLang();

  const buttonClass =
    'group/btn relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-ink px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent hover:text-white hover:before:scale-x-100';

  const arrow = (
    <ArrowUpRight
      aria-hidden
      className="relative z-10 size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
      strokeWidth={1.8}
    />
  );

  return (
    <section className={cn('section-y bg-white', className)}>
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Texte */}
          <div>
            <SectionHeading
              eyebrow={t(eyebrow)}
              titleLines={titleLines}
              titleClassName="title-lg text-ink"
              text={t(text)}
            />

            <motion.div
              className="mt-9"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            >
              {isInternal(buttonHref) ? (
                <Link to={buttonHref} className={buttonClass}>
                  <span className="relative z-10">{t(button)}</span>
                  {arrow}
                </Link>
              ) : (
                <a
                  href={buttonHref}
                  className={buttonClass}
                  {...(buttonHref.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'noreferrer noopener' })}
                >
                  <span className="relative z-10">{t(button)}</span>
                  {arrow}
                </a>
              )}
            </motion.div>
          </div>

          {/* Deux images chevauchées */}
          <div className="relative grid grid-cols-2 gap-4 sm:gap-6">
            <motion.div
              className="group col-start-1"
              initial={{ opacity: 0, y: 50, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              viewport={viewportOnce}
              transition={{ duration: 0.95, ease: EASE }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={firstImage}
                  alt={t(firstImageAlt)}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover grayscale transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                />
              </div>
            </motion.div>

            <motion.div
              className="group col-start-2 mt-14 sm:mt-20"
              initial={{ opacity: 0, y: 60, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 2 }}
              viewport={viewportOnce}
              transition={{ duration: 0.95, ease: EASE, delay: 0.16 }}
            >
              <div className="aspect-[3/4] overflow-hidden shadow-[0_28px_60px_-34px_rgba(26,26,26,0.55)]">
                <img
                  src={secondImage}
                  alt={t(secondImageAlt)}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                />
              </div>
              <span
                aria-hidden
                className="absolute -bottom-4 -left-4 -z-10 size-24 bg-accent/15 sm:-left-8 sm:size-32"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
