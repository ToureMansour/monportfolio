import { motion } from 'motion/react';
import { ArrowUpRight, Cpu, Layers, Server, Sparkles, Code2, Smartphone, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { EASE, stagger, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';

const SERVICE_ICONS = {
  server: Server,
  mobile: Smartphone,
  sparkles: Sparkles,
  code: Code2,
  layers: Layers,
  database: Database,
  cpu: Cpu,
} as const;

export const iconFor = (name: keyof typeof SERVICE_ICONS) => SERVICE_ICONS[name];

type Props = {
  className?: string;
  /** Débordement négatif pour chevaucher le bas du hero. */
  overlap?: boolean;
  heading?: boolean;
};

/**
 * Les 3 cartes de services sur fond noir. Au survol : translation
 * vers le haut de 8px, flèche qui glisse à droite, fond qui s'éclaircit.
 */
export function ServiceCards({ className, overlap = false, heading = false }: Props) {
  const { t } = useLang();

  return (
    <section
      className={cn('section-y bg-sand', className)}
      aria-label={t({ fr: 'Services', en: 'Services' })}
    >
      <div className="container-x">
        <motion.div
          className="grid gap-px bg-line md:grid-cols-3"
          variants={stagger(0.13)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {services.map((service) => {
            const Icon = iconFor(service.icon);
            return (
              <motion.article
                key={service.slug}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
                }}
                className="group relative isolate overflow-hidden bg-ink p-8 transition-colors duration-500 hover:bg-charcoal sm:p-10"
              >
                {/* Filet d'accent qui se déploie par le haut */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between gap-6">
                  <span className="grid size-12 shrink-0 place-items-center border border-white/15 text-accent transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[0.625rem] tracking-[0.2em] text-white/25">
                    {String(services.indexOf(service) + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-[1.0625rem] font-bold uppercase leading-snug tracking-[0.01em] text-white sm:text-lg">
                  {t(service.title)}
                </h3>

                <p className="mt-4 text-[0.8125rem] leading-[1.85] text-white/50">
                  {t(service.text)}
                </p>

                <Link
                  to="/services"
                  className="mt-8 inline-flex items-center gap-2 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors duration-300 group-hover:text-accent"
                >
                  {t({ fr: 'En savoir plus', en: 'Learn more' })}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                    strokeWidth={1.8}
                  />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/** Cartes de services de la page Services, sans fond, sur une section claire. */
export function ServiceCardsLight({ className }: { className?: string }) {
  const { t } = useLang();

  return (
    <section className={cn('section-y bg-white', className)}>
      <div className="container-x">
        <motion.div
          className="grid gap-px bg-line md:grid-cols-3"
          variants={stagger(0.13)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {services.map((service, i) => {
            const Icon = iconFor(service.icon);
            return (
              <motion.article
                key={service.slug}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
                }}
                className="group relative isolate flex flex-col overflow-hidden bg-ink p-8 transition-[transform,background-color] duration-500 hover:-translate-y-2 hover:bg-charcoal sm:p-10"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between gap-6">
                  <span className="grid size-12 shrink-0 place-items-center border border-white/15 text-accent transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[0.625rem] tracking-[0.2em] text-white/25">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-lg font-bold uppercase leading-snug text-white">
                  {t(service.title)}
                </h3>
                <p className="mt-4 flex-1 text-[0.8125rem] leading-[1.85] text-white/50">
                  {t(service.text)}
                </p>
                <Link
                  to="/services"
                  className="mt-8 inline-flex items-center gap-2 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors duration-300 group-hover:text-accent"
                >
                  {t({ fr: 'En savoir plus', en: 'Learn more' })}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-500 group-hover:translate-x-1.5"
                    strokeWidth={1.8}
                  />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
