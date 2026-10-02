import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, type ReactNode } from 'react';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { Modal } from './Modal';

export type LightboxItem = { src: string; alt: L; caption?: L };

type Props = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
};

/** Visionneuse plein écran : clavier (←/→/Échap), molette, thumbnails. */
export function Lightbox({ items, index, onClose, onIndexChange }: Props) {
  const { t } = useLang();
  const open = index !== null;
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + count) % count);
    },
    [index, count, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const item = index !== null ? items[index] : null;

  return (
    <Modal open={open} onClose={onClose} size="wide" label={t({ fr: 'Visionneuse', en: 'Lightbox' })}>
      {item ? (
        <div className="flex flex-col">
          <div className="relative flex items-center justify-center bg-black/95 p-2 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.img
                key={item.src}
                src={item.src}
                alt={t(item.alt)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </AnimatePresence>

            {count > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t({ fr: 'Image précédente', en: 'Previous image' })}
                  className="absolute left-2 grid size-11 place-items-center border border-white/20 text-white transition-colors duration-300 hover:border-accent hover:bg-accent sm:left-4 sm:size-12"
                >
                  <ChevronLeft aria-hidden className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t({ fr: 'Image suivante', en: 'Next image' })}
                  className="absolute right-2 grid size-11 place-items-center border border-white/20 text-white transition-colors duration-300 hover:border-accent hover:bg-accent sm:right-4 sm:size-12"
                >
                  <ChevronRight aria-hidden className="size-5" />
                </button>
              </>
            ) : null}
          </div>

          {item.caption || count > 1 ? (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-6">
              <p className="text-[0.8125rem] text-white/70">
                {item.caption ? t(item.caption) : t(item.alt)}
              </p>
              {count > 1 ? (
                <p className="font-mono text-xs text-white/45">
                  {String((index ?? 0) + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </Modal>
  );
}
