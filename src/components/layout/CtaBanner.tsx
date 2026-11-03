import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { site } from '../../data/site';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';

type Props = {
  title: L;
  text: L;
  button: L;
  className?: string;
  /** Débordement vers le bas pour chevaucher le haut du footer. */
  overlap?: boolean;
};

/**
 * Bannière CTA sombre, posée sur un fond sombre, qui chevauche le haut du
 * footer. Le footer réserve la place du débordement via `--cta-overlap`.
 */
export function CtaBanner({ title, text, button, className, overlap = true }: Props) {
  const { t } = useLang();

  const whatsappHref = `${site.whatsapp}?text=${encodeURIComponent(
    t({
      fr: 'Bonjour Mansour, je souhaite démarrer la conversation au sujet d’un projet.',
      en: 'Hello Mansour, I would like to start a conversation about a project.',
    }),
  )}`;

  return (
    <section
      className={cn(
        'relative z-[2] bg-ink pt-16 sm:pt-20',
        overlap ? 'pb-0' : 'pb-16 sm:pb-20',
        className,
      )}
      style={overlap ? { marginBottom: 'calc(var(--cta-overlap) * -1)' } : undefined}
      aria-labelledby="cta-title"
    >
      <div className="container-x">
        <div className="relative isolate overflow-hidden border border-white/10 bg-charcoal shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
          {/* Voile image très discret */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(166,93,55,0.28),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(166,93,55,0.16),transparent_50%)]"
          />
          {/* Motif discret */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />

          <div className="px-6 py-16 text-center sm:px-10 sm:py-20 lg:py-24">
            <motion.p
              className="eyebrow eyebrow-light justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {t({ fr: 'Contact', en: 'Contact' })}
            </motion.p>

            <motion.h2
              id="cta-title"
              className="mx-auto mt-6 max-w-[22ch] font-display text-[clamp(1.5rem,0.9rem+3vw,2.75rem)] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-white"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
            >
              {t(title)}
            </motion.h2>

            <motion.p
              className="mx-auto mt-6 max-w-[52ch] text-[0.9375rem] leading-[1.85] text-white/60"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            >
              {t(text)}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, ease: EASE, delay: 0.3 }}
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                className="group/cta relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-white/20 px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent hover:before:scale-x-100"
              >
                <span className="relative z-10">{t(button)}</span>
                <ArrowUpRight
                  aria-hidden
                  className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </a>

              <a
                href={`mailto:${site.email}`}
                className="text-center text-sm lowercase text-white/70 underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
              >
                {site.email}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
