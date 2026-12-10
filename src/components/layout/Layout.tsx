import { motion, useScroll, useSpring } from 'motion/react';
import type { ReactNode } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { CommandPalette } from './CommandPalette';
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

  /* Barre de progression de lecture en haut de l'écran. */
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });

  return (
    <div className="min-h-screen bg-white">
      {/* Doit vivre dans le router : il s'appuie sur useLocation. */}
      <SmoothScroll />

      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[160] h-[3px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <CommandPalette />

      <Header tone={isNotFound || pathname === '/' ? 'overlay' : 'solid'} />

      <main id="main" className="relative">
        {/* Rideau sombre qui balaie l'écran entre deux pages. Le contenu
            suivant est déjà monté dessous : plus de flash blanc. */}
        <motion.div
          key={pathname}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[150] origin-top bg-ink"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        />
        <Outlet />
      </main>

      <CtaBanner title={ui.cta.title} text={ui.cta.text} button={ui.cta.button} />

      <Footer />

      <ScrollToTop />
    </div>
  );
}

export default Layout;
