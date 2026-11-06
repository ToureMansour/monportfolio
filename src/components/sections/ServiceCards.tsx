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

type Service = (typeof services)[number];

type Props = {
  className?: string;
  limit?: number;
  heading?: boolean;
  viewAll?: boolean;
};

const rowMotion = {
  hidden: { opacity: 0, y: 30, clipPath: 'inset(0 0 100% 0)' },
  show: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.8, ease: EASE },
  },
};

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const { t } = useLang();
  const Icon = iconFor(service.icon);
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.li variants={rowMotion} className="group relative">
      <Link
        to={`/services/${service.slug}`}
        className="relative isolate grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2 border-b border-ink/10 py-7 before:absolute before:inset-0 before:-z-10 before:bg-accent/[0.04] before:opacity-0 before:transition-opacity before:duration-500 group-hover:before:opacity-100 sm:grid-cols-[3.25rem_3.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-7 sm:py-9"
      >
        <span className="pt-1 font-mono text-[0.625rem] tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-accent sm:pt-0">
          {number}
        </span>

        <span className="hidden size-12 place-items-center border border-ink/15 text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:grid">
          <Icon aria-hidden className="size-5" strokeWidth={1.6} />
        </span>

        <div className="min-w-0">
          <h3 className="flex items-center gap-2 font-display text-[1.125rem] font-bold uppercase leading-snug tracking-[0.01em] text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 sm:text-[1.375rem]">
            <Icon aria-hidden className="size-4 shrink-0 text-accent sm:hidden" strokeWidth={1.8} />
            {t(service.title)}
          </h3>
          <p className="mt-2 max-w-[62ch] text-[0.8125rem] leading-[1.85] text-graphite/75 transition-colors duration-300 group-hover:text-graphite">
            {t(service.text)}
          </p>
        </div>

        <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:mt-0 sm:size-12">
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.8}
          />
        </span>

        <span
          aria-hidden
          className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />
      </Link>
    </motion.li>
  );
}

function ServiceList({ list }: { list: readonly Service[] }) {
  return (
    <motion.ul
      className="border-t border-ink/10"
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {list.map((service, index) => (
        <ServiceRow key={service.slug} service={service} index={index} />
      ))}
    </motion.ul>
  );
}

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

        <ServiceList list={list} />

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

export function ServiceCardsLight({ className }: { className?: string }) {
  const { t } = useLang();

  return (
    <section
      className={cn('section-y bg-white', className)}
      aria-label={t({ fr: 'Nos services', en: 'Our services' })}
    >
      <div className="container-x">
        <ServiceList list={services} />
      </div>
    </section>
  );
}
