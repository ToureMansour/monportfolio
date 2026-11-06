import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/content';
import type { Project } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';

function ProjectTile({
  project,
  index,
  clone = false,
}: {
  project: Project;
  index: number;
  clone?: boolean;
}) {
  const { t } = useLang();

  return (
    <li className="w-[70vw] max-w-[19rem] shrink-0 sm:w-[16rem] lg:w-[18rem]">
      <Link
        to={`/projects/${project.slug}`}
        tabIndex={clone ? -1 : undefined}
        className="group/card relative block overflow-hidden bg-charcoal"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={project.image}
            alt={clone ? '' : t(project.title)}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top grayscale transition-[transform,filter] duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.08] group-hover/card:grayscale-0"
          />

          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent"
          />

          <span className="absolute left-0 top-0 bg-ink/80 px-2.5 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/70 backdrop-blur-sm">
            {String(index + 1).padStart(2, '0')}
          </span>

          <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border border-white/20 bg-ink/40 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover/card:opacity-100">
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.8} />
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
        </div>
      </Link>
    </li>
  );
}

/** Galerie défilante des projets récents, avec pause au survol. */
export function ImageStrip({ className }: { className?: string }) {
  const { t } = useLang();
  const items = projects.slice(0, 6);

  return (
    <section
      className={cn('overflow-hidden bg-ink py-14 sm:py-16', className)}
      aria-label={t({ fr: 'Aperçu du travail', en: 'Work preview' })}
    >
      <div className="container-x">
        <motion.div
          className="mb-8 flex items-end justify-between gap-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: EASE }}
        >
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
        </motion.div>
      </div>

      <div className="gallery-marquee relative overflow-hidden">
        <div className="animate-gallery flex w-max">
          <ul className="flex shrink-0 gap-4 pr-4">
            {items.map((project, index) => (
              <ProjectTile key={project.slug} project={project} index={index} />
            ))}
          </ul>
          <ul aria-hidden className="flex shrink-0 gap-4 pr-4">
            {items.map((project, index) => (
              <ProjectTile key={`${project.slug}-clone`} project={project} index={index} clone />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
