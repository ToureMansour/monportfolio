import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';

/** Bouton « retour en haut » visible après 400px de défilement. */
export function ScrollToTop() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setVisible(window.scrollY > 400));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={toTop}
          aria-label={t({ fr: 'Retour en haut', en: 'Back to top' })}
          className="fixed bottom-6 right-5 z-[90] grid size-12 place-items-center border border-white/15 bg-ink/90 text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur transition-colors duration-300 hover:border-accent hover:bg-accent sm:bottom-8 sm:right-8 sm:size-13"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <ArrowUp aria-hidden className="size-5" strokeWidth={1.8} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
