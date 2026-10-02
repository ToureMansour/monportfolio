import { motion } from 'motion/react';
import { stats } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { BulletList } from '../ui/BulletList';
import { RevealImage } from '../ui/RevealImage';
import { SectionHeading } from '../ui/SectionHeading';
import { Stats } from '../ui/Stats';
import type { L } from '../../data/types';

type Props = {
  eyebrow: L;
  titleLines: string[];
  text: L;
  bullets: L[];
  image: string;
  imageAlt: L;
  /** `imageLeft` inverse la disposition. */
  imageLeft?: boolean;
  className?: string;
  withStats?: boolean;
};

/**
 * Section « Perfect team » : grande image d'un côté, texte + listes
 * à puces sur 2 colonnes et 3 statistiques de l'autre.
 */
export function PerfectTeam({
  eyebrow,
  titleLines,
  text,
  bullets,
  image,
  imageAlt,
  imageLeft = true,
  className,
  withStats = true,
}: Props) {
  const { t } = useLang();

  return (
    <section className={cn('section-y bg-white', className)}>
      <div className="container-x">
        <div
          className={cn(
            'grid items-center gap-12 lg:grid-cols-2 lg:gap-16',
            !imageLeft && 'lg:[&>*:first-child]:order-2',
          )}
        >
          {/* Image */}
          <motion.div
            className="group"
            initial={{ opacity: 0, x: imageLeft ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: EASE }}
          >
            <RevealImage
              src={image}
              alt={t(imageAlt)}
              wrapperClassName="aspect-[4/5] w-full"
              className="grayscale transition-[filter] duration-700 group-hover:grayscale-0"
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
            {/* Lueur d'accent */}
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-5 -right-5 -z-10 size-32 bg-accent/10"
            />
          </motion.div>

          {/* Texte */}
          <div>
            <SectionHeading
              eyebrow={t(eyebrow)}
              titleLines={titleLines}
              titleClassName="title-lg text-ink"
              text={t(text)}
            />

            <BulletList
              items={bullets}
              columns={2}
              className="mt-9"
              icon="arrow"
            />

            {withStats ? <Stats items={stats} className="mt-12" /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
