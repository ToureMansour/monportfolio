import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { site } from '../../data/site';
import { EASE } from '../../lib/animations';

/**
 * Loader initial : logo qui apparaît + barre de progression,
 * retiré une fois la fenêtre chargée (ou après un délai de sécurité).
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDone(true);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const DURATION = 1100;

    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Filet de sécurité si `load` traîne (images, polices)
    const finish = () => setTimeout(() => setDone(true), 260);
    const timer = window.setTimeout(finish, 1600);
    window.addEventListener('load', () => window.setTimeout(() => setDone(true), 200), {
      once: true,
    });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="fixed inset-0 z-[300] grid place-items-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: EASE }}
          aria-hidden
        >
          <div className="w-[min(20rem,72vw)] text-center">
            <motion.p
              className="font-display text-[0.8125rem] font-bold uppercase tracking-[0.32em] text-white"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {site.initials}
            </motion.p>

            <div className="mt-5 h-px w-full overflow-hidden bg-white/15">
              <motion.div
                className="h-full origin-left bg-accent"
                style={{ scaleX: progress / 100 }}
              />
            </div>

            <p className="mt-4 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white/40">
              {String(progress).padStart(3, '0')}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
