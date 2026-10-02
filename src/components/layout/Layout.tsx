import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { CtaBanner } from './CtaBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollToTop } from './ScrollToTop';
import { SmoothScroll } from './SmoothScroll';

/** Marqueur posé sur la route 404, lu via `useMatches`. */
export const NOT_FOUND_HANDLE = Symbol('not-found');

/**
 * Coquille commune à toutes les pages : header, contenu, CTA, footer.
 * Montée une seule fois comme route racine, donc les transitions de page
 * survivent à la navigation.
 */
export function Layout() {
  const { pathname } = useLocation();
  const matches = useMatches();
  const { ui } = useLang();

  /* `pathname` vaut l'URL demandée, pas le motif de route : la route 404 se
     signale donc via son `handle`. */
  const isNotFound = matches[matches.length - 1]?.handle === NOT_FOUND_HANDLE;

  return (
    <div className="min-h-screen bg-white">
      {/* Doit vivre dans le router : il s'appuie sur useLocation. */}
      <SmoothScroll />

      <Header tone={isNotFound || pathname === '/' ? 'overlay' : 'solid'} />

      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {/* Rideau sombre qui balaie l'écran entre deux pages */}
            <motion.div
              aria-hidden
              className="pointer-events-none fixed inset-0 z-[150] origin-top bg-ink"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
            />
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <CtaBanner title={ui.cta.title} text={ui.cta.text} button={ui.cta.button} />

      <Footer />

      <ScrollToTop />
    </div>
  );
}

export default Layout;
