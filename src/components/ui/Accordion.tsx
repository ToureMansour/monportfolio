import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { cn } from '../../lib/utils';
import { EASE } from '../../lib/animations';

type Item = { question: L; answer: L };

type Props = {
  items: Item[];
  /** Ouvre le premier panneau par défaut. */
  defaultOpen?: number | null;
  className?: string;
  light?: boolean;
};

/**
 * Accordéon accessible : chaque en-tête est un <button> avec
 * aria-expanded / aria-controls, et la région répondante est liée
 * par aria-labelledby. Un seul panneau reste ouvert à la fois.
 */
export function Accordion({ items, defaultOpen = null, className, light = false }: Props) {
  const { t } = useLang();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className={cn('divide-y', light ? 'divide-white/12' : 'divide-line', className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div key={i}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  'group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-300',
                  light ? 'hover:text-accent' : 'hover:text-accent',
                )}
              >
                <span
                  className={cn(
                    'font-display text-[0.9375rem] font-semibold uppercase leading-snug tracking-[0.02em] transition-colors sm:text-base',
                    light ? 'text-white' : 'text-ink',
                  )}
                >
                  {t(item.question)}
                </span>
                <span
                  className={cn(
                    'mt-0.5 grid size-8 shrink-0 place-items-center border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    light
                      ? 'border-white/25 group-hover:border-accent group-hover:bg-accent'
                      : 'border-line group-hover:border-accent group-hover:bg-accent',
                    isOpen && 'rotate-180 border-accent bg-accent',
                  )}
                >
                  <ChevronDown
                    aria-hidden
                    className="size-4 text-ink transition-colors duration-300 group-hover:text-white"
                    strokeWidth={2.2}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    height: { duration: 0.4, ease: EASE },
                    opacity: { duration: 0.3 },
                  }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      'pb-6 pr-12 text-[0.875rem] leading-[1.85]',
                      light ? 'text-white/65' : 'text-muted',
                    )}
                  >
                    {t(item.answer)}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
