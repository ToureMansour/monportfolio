import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

type Props = {
  rating?: number;
  className?: string;
  size?: number;
  /** Les étoiles s'allument une à une (utilisé dans le slider). */
  animate?: boolean;
  delay?: number;
};

/** Cinq étoiles. `animate` déclenche l'allumage séquentiel. */
export function Stars({ rating = 5, className, size = 16, animate = false, delay = 0 }: Props) {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div
      className={cn('flex items-center gap-1', className)}
      role="img"
      aria-label={`${rating} / 5`}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < rating;
        const star = (
          <Star
            aria-hidden
            style={{ width: size, height: size }}
            className={cn(
              'shrink-0',
              filled ? 'fill-accent text-accent' : 'fill-transparent text-line',
            )}
            strokeWidth={1.4}
          />
        );

        if (!animate || reduce) {
          return <span key={i}>{star}</span>;
        }

        return (
          <motion.span
            key={i}
            initial={{ opacity: 0.25, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              delay: delay + i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {star}
          </motion.span>
        );
      })}
    </div>
  );
}
