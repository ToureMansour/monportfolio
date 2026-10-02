import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import type { L } from '../../data/types';
import { site } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';

type Props = {
  quote: L;
  callLabel: L;
  className?: string;
};

/**
 * Bannière citation : fond sombre, grosse citation en capitales
 * blanches, et à gauche un bloc « CALL NOW » avec icône téléphone.
 */
export function QuoteBanner({ quote, callLabel, className }: Props) {
  const { t } = useLang();

  return (
    <section className={cn('relative isolate overflow-hidden bg-ink', className)}>
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_78%_18%,rgba(166,93,55,0.34),transparent_58%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[url('/images/placeholders/quote-banner.svg')] bg-cover bg-center opacity-25"
      />
      <div aria-hidden className="absolute inset-0 -z-10 scrim" />

      <div className="container-x grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[auto_1fr] lg:gap-16">
        {/* Bloc CALL NOW */}
        <motion.div
          className="flex items-center gap-5 lg:flex-col lg:items-start lg:gap-4"
          initial={{ opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.85, ease: EASE }}
        >
          <span className="grid size-16 shrink-0 place-items-center border border-accent bg-accent text-white">
            <Phone aria-hidden className="size-6" strokeWidth={1.6} />
          </span>
          <div>
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.24em] text-white/45">
              {t(callLabel)}
            </p>
            <a
              href={site.phoneHref}
              className="link-underline mt-1 block font-display text-xl font-bold tracking-tight text-white transition-colors duration-300 hover:text-accent sm:text-2xl"
            >
              {site.phone}
            </a>
          </div>
        </motion.div>

        {/* Citation */}
        <div className="overflow-hidden">
          <motion.blockquote
            className="font-display text-[clamp(1.375rem,0.85rem+2.6vw,2.5rem)] font-bold uppercase leading-[1.15] tracking-[-0.02em] text-white"
            initial={{ y: '108%' }}
            whileInView={{ y: '0%' }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: EASE, delay: 0.1 }}
          >
            {t(quote)}
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
