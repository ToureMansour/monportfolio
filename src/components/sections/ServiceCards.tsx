import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { EASE, stagger, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';

const SERVICE_ICONS = {
  server: Server,
  mobile: Smartphone,
  sparkles: Sparkles,
  code: Code2,
  layers: Layers,
  database: Database,
  cpu: Cpu,
  globe: Globe,
  cart: ShoppingCart,
  wrench: Wrench,
} as const;

export const iconFor = (name: keyof typeof SERVICE_ICONS) => SERVICE_ICONS[name];

type Props = {
  className?: string;
  /** Nombre de cartes à afficher ; toutes par défaut. */
  limit?: number;
  /** Affiche le titre de section « Nos services ». */
  heading?: boolean;
  /** Affiche le bouton « Voir plus » vers la page Services. */
  viewAll?: boolean;
};

const cardMotion = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const { t } = useLang();
  const Icon = iconFor(service.icon);

  return (
    <motion.article
      variants={cardMotion}
      className="group relative isolate flex flex-col overflow-hidden bg-ink p-8 transition-[transform,background-color] duration-500 hover:-translate-y-1 hover:bg-charcoal sm:p-10"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between gap-6">
        <span className="grid size-12 shrink-0 place-items-center border border-white/15 text-accent transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
          <Icon aria-hidden className="size-5" strokeWidth={1.6} />
        </span>
        <span className="font-mono text-[0.625rem] tracking-[0.2em] text-white/25">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-7 font-display text-[1.0625rem] font-bold uppercase leading-snug tracking-[0.01em] text-white sm:text-lg">
        {t(service.title)}
      </h3>

      <p className="mt-4 flex-1 text-[0.8125rem] leading-[1.85] text-white/50">
        {t(service.text)}
      </p>

      <Link
        to={`/services/${service.slug}`}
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
}

/**
 * Les cartes de services sur fond noir. Au survol : translation vers le haut,
 * flèche qui glisse à droite, fond qui s'éclaircit. Chaque carte mène à sa
 * page de détail.
 */
export function ServiceCards({ className, limit, heading = false, viewAll = false }: Props) {
  const { t } = useLang();
  const list = typeof limit === 'number' ? services.slice(0, limit) : services;

  return (
    <section
      className={cn('section-y bg-sand', className)}
      aria-label={t({ fr: 'Nos services', en: 'Our services' })}
    >
      <div className="container-x">
        {heading ? (
          <SectionHeading
            eyebrow={t({ fr: 'Nos services', en: 'Our services' })}
            titleLines={[
              t({ fr: 'Ce que je peux', en: 'What I can' }),
              t({ fr: 'construire', en: 'build' }),
            ]}
            titleClassName="title-lg text-ink"
            text={t({
              fr: 'Du site vitrine à l’application métier, en passant par la boutique en ligne et la maintenance. Chaque prestation a sa page détaillée.',
              en: 'From showcase sites to business applications, online stores and maintenance. Every service has its own detailed page.',
            })}
            className="mb-12"
          />
        ) : null}

        <motion.div
          className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {list.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </motion.div>

        {viewAll ? (
          <div className="mt-12 flex justify-center">
            <Link
              to="/services"
              className="group/all relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-ink px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:text-white hover:before:scale-x-100"
            >
              <span className="relative z-10">{t({ fr: 'Voir plus', en: 'View more' })}</span>
              <ArrowRight
                aria-hidden
                className="relative z-10 size-4 transition-transform duration-300 group-hover/all:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Cartes de services de la page Services, sans fond, sur une section claire. */
export function ServiceCardsLight({ className }: { className?: string }) {
  const { t } = useLang();

  return (
    <section
      className={cn('section-y bg-white', className)}
      aria-label={t({ fr: 'Nos services', en: 'Our services' })}
    >
      <div className="container-x">
        <motion.div
          className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
