import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useCallback, useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';

type Props = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** `wide` pour les lightbox plein écran, `fit` pour les vidéos. */
  size?: 'fit' | 'wide';
  label?: string;
  className?: string;
};

/**
 * Modale accessible : rôle dialog + aria-modal, focus déplacé à
 * l'ouverture, piégé dans la modale, fermé par Échap ou au clic
 * sur le fond, et le scroll de la page est bloqué.
 */
export function Modal({ open, onClose, children, size = 'fit', label, className }: Props) {
  const { t } = useLang();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  // Bloque le scroll de la page
  useEffect(() => {
    if (!open) return;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);

  // Focus + piège de tabulation + Échap
  useEffect(() => {
    if (!open) return;
    restoreFocus.current = document.activeElement as HTMLElement;
    const node = panelRef.current;
    node?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !node) return;

      const focusables = node.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), video, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      restoreFocus.current?.focus?.();
    };
  }, [open, onClose]);

  const onBackdrop = useCallback(
    (e: MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label ?? t({ fr: 'Fenêtre', en: 'Dialog' })}
          className="fixed inset-0 z-[120] grid place-items-center bg-ink/92 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={onBackdrop}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className={cn(
              'relative w-full overflow-hidden bg-charcoal outline-none',
              size === 'fit' ? 'max-w-4xl' : 'max-w-[min(1200px,100%)]',
              className,
            )}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.38, ease: EASE }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t({ fr: 'Fermer', en: 'Close' })}
              className="absolute right-3 top-3 z-10 grid size-10 place-items-center border border-white/20 bg-ink/70 text-white transition-colors duration-300 hover:border-accent hover:bg-accent sm:right-4 sm:top-4"
            >
              <X aria-hidden className="size-5" strokeWidth={1.8} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
