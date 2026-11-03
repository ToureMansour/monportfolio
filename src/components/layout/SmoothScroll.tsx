import Lenis from 'lenis';
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { SCROLL_OFFSET } from '../../hooks/useUi';

/**
 * Défilement fluide via Lenis. Désactivé si l'utilisateur demande
 * moins d'animation, et les ancres #hash natives sont désactivées
 * (voir index.css) pour éviter le conflit.
 */
export function SmoothScroll() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Lenis pilote le scroll : on neutralise l'ancrage natif
    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';

    return () => {
      cancelAnimationFrame(frame);
      html.style.scrollBehavior = '';
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  // Remet la vue en haut à chaque changement de route, via Lenis
  useEffect(() => {
    let top = 0;

    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        top =
          target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      }
    }

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(top, { immediate: true });
    } else {
      window.scrollTo({ top, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return null;
}
