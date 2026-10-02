import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { EASE } from '../lib/animations';

/** Page 404 : hero sombre plein écran, « ERROR 404 », bouton retour. */
export function NotFoundContent() {
  const { t } = useLang();

  return (
    <section className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-ink px-6 py-32">
      {/* Fond */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[url('/images/placeholders/banner.svg')] bg-cover bg-center opacity-20"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_35%,rgba(166,93,55,0.3),transparent_62%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 scrim" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="text-center">
        {/* 404 flottant avec léger décalage de teinte (effet glitch) */}
        <div className="relative inline-block">
          <motion.p
            className="animate-float font-display text-[clamp(4.5rem,2rem+17vw,13rem)] font-bold uppercase leading-[0.85] tracking-[-0.045em] text-white"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          >
            Error 404
          </motion.p>
          <motion.span
            aria-hidden
            className="animate-shimmer absolute inset-0 font-display text-[clamp(4.5rem,2rem+17vw,13rem)] font-bold uppercase leading-[0.85] tracking-[-0.045em] mix-blend-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Error 404
          </motion.span>
        </div>

        <motion.p
          className="mt-8 font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-white/45"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
        >
          {t({ fr: 'Page introuvable, revenez en arrière', en: 'Page not found, please go back' })}
        </motion.p>

        <motion.div
          className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
        >
          <Link
            to="/"
            className="group/back relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-white/25 px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:before:scale-x-100"
          >
            <ArrowLeft
              aria-hidden
              className="relative z-10 size-4 transition-transform duration-300 group-hover/back:-translate-x-1"
              strokeWidth={1.8}
            />
            <span className="relative z-10">
              {t({ fr: 'Retour à l’accueil', en: 'Back to home' })}
            </span>
          </Link>

          <Link
            to="/blog"
            className="inline-flex h-13 items-center justify-center border border-white/15 px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors duration-300 hover:border-white/40 hover:text-white"
          >
            {t({ fr: 'Lire le blog', en: 'Read the blog' })}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function NotFound() {
  return <NotFoundContent />;
}
