import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/content';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';

/** Bande de miniatures projets, décalées verticalement pour un rythme éditorial. */
export function ImageStrip({ className }: { className?: string }) {
  const { t } = useLang();
  const items = projects.slice(0, 6);

  return (
    <section
      className={cn('overflow-hidden bg-ink py-14 sm:py-16', className)}
      aria-label={t({ fr: 'Aperçu du travail', en: 'Work preview' })}
    >
      <div className="container-x">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.24em] text-white/40">
              {t({ fr: 'Galerie', en: 'Gallery' })}
            </p>
            <p className="mt-2 font-display text-lg font-bold uppercase tracking-[0.02em] text-white">
              {t({ fr: 'Projets récents', en: 'Recent work' })}
            </p>
          </div>
          <Link
            to="/projects"
            className="group/all inline-flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-accent"
          >
            {t({ fr: 'Tous les projets', en: 'All projects' })}
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
              strokeWidth={1.8}
            />
          </Link>
        </div>

        <motion.div
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {items.map((project, i) => (
            <motion.div
              key={project.slug}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
              }}
              className={cn(
                'group relative overflow-hidden',
                i % 2 === 1 && 'lg:translate-y-8',
                i % 3 === 2 && 'lg:translate-y-4',
              )}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="group/card relative block overflow-hidden"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-charcoal">
                  <img
                    src={project.image}
                    alt={t(project.title)}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top grayscale transition-[transform,filter] duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-108 group-hover/card:grayscale-0"
                  />
                </div>

                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent"
                />

                <span className="absolute left-0 top-0 bg-ink/80 px-2.5 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/70 backdrop-blur-sm">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                  <span className="font-display text-[0.8125rem] font-bold uppercase leading-tight tracking-[0.01em] text-white">
                    {t(project.title)}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                    strokeWidth={1.8}
                  />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
