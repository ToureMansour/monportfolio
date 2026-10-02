import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { Testimonial } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { Stars } from './Stars';

type Props = {
  items: Testimonial[];
  className?: string;
  /** Durée d'auto-défilement, 0 pour désactiver. */
  interval?: number;
};

export function TestimonialSlider({ items, className, interval = 7000 }: Props) {
  const { t } = useLang();
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const count = items.length;

  const paginate = useCallback(
    (delta: number) => setState(([i]) => [(i + delta + count) % count, delta]),
    [count],
  );

  const jump = useCallback(
    (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1]),
    [],
  );

  // Auto-défilement, suspendu si l'utilisateur navigue au clavier
  useEffect(() => {
    if (interval <= 0) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => paginate(1), interval);
    return () => window.clearInterval(id);
  }, [interval, paginate]);

  const current = items[index];

  return (
    <div className={cn('relative', className)}>
      <div className="relative min-h-[19rem] border border-line bg-white p-7 sm:min-h-[16rem] sm:p-10">
        <Quote
          aria-hidden
          className="absolute right-6 top-6 size-12 text-line sm:size-16"
          strokeWidth={1}
        />

        <AnimatePresence mode="wait" custom={dir}>
          <motion.figure
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 44 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -44 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative flex h-full flex-col justify-between gap-7"
          >
            <div>
              <Stars rating={current.rating} animate />
              <blockquote className="mt-5 font-display text-[1.0625rem] font-medium leading-[1.55] tracking-[-0.01em] text-ink sm:text-xl">
                « {t(current.quote)} »
              </blockquote>
            </div>

            <figcaption className="flex items-center gap-4">
              <img
                src={current.avatar}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-12 shrink-0 object-cover grayscale"
              />
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-ink">
                  {current.name}
                </p>
                <p className="mt-0.5 text-[0.8125rem] text-muted">{t(current.role)}</p>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Contrôles */}
      <div className="mt-7 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => jump(i)}
              aria-label={t({ fr: `Aller au témoignage ${i + 1}`, en: `Go to testimonial ${i + 1}` })}
              aria-current={i === index}
              className={cn(
                'h-[3px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                i === index ? 'w-11 bg-accent' : 'w-6 bg-line hover:bg-muted',
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label={t({ fr: 'Témoignage précédent', en: 'Previous testimonial' })}
            className="grid size-11 place-items-center border border-line text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label={t({ fr: 'Témoignage suivant', en: 'Next testimonial' })}
            className="grid size-11 place-items-center border border-line text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
