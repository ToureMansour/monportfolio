import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { EASE, viewportOnce } from '../../lib/animations';

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Enveloppe : la révélation par masque s'applique au parent. */
  wrapperClassName?: string;
  /** `scale` ajoute le zoom léger au survol. */
  hover?: 'scale' | 'none';
  priority?: boolean;
  /** Attente avant l'animation, pour les cascades. */
  delay?: number;
  /** `left` balaie de gauche à droite, `bottom` de bas en haut. */
  direction?: 'left' | 'bottom';
  sizes?: string;
};

/**
 * Image avec révélation par masque (clip-path) au scroll et zoom 1.08
 * au survol. `priority` désactive le lazy-loading (images LCP).
 */
export function RevealImage({
  src,
  alt,
  className,
  wrapperClassName,
  hover = 'scale',
  priority = false,
  delay = 0,
  direction = 'left',
  sizes,
}: Props) {
  return (
    <motion.div
      className={cn('relative overflow-hidden', wrapperClassName)}
      initial={false}
    >
      <motion.div
        className="size-full"
        variants={{
          hidden: {
            clipPath:
              direction === 'left' ? 'inset(0 100% 0 0)' : 'inset(100% 0 0 0)',
          },
          show: {
            clipPath: 'inset(0 0 0 0)',
            transition: { duration: 1.05, ease: EASE, delay },
          },
        }}
        initial="hidden"
        /* Les images prioritaires (hero) sont toujours visibles au montage :
           on anime directement pour éviter que `whileInView` ne se déclenche
           pas lors d'un retour sur la page. */
        animate={priority ? 'show' : undefined}
        whileInView={priority ? undefined : 'show'}
        viewport={priority ? undefined : viewportOnce}
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={sizes}
          className={cn(
            'size-full object-cover',
            hover === 'scale' &&
              'transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:group-hover:scale-100',
            className,
          )}
        />
      </motion.div>
    </motion.div>
  );
}
