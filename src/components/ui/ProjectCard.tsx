import { motion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useState, type Key } from 'react';
import type { Project } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { ProjectModal } from './ProjectModal';

type Props = {
  project: Project;
  index?: number;
  className?: string;
  key?: Key;
};

/**
 * Carte projet : image en grand, ligne d'eyebrow, titre en capitales,
 * texte court, liste à puces et bouton « Read more » qui ouvre
 * le détail en modale (le design ne prévoit pas de page projet).
 */
export function ProjectCard({ project, index = 0, className }: Props) {
  const { t } = useLang();
  const [detailOpen, setDetailOpen] = useState(false);

  return (
    <>
      <motion.article
        className={cn(
          'group relative isolate flex flex-col border border-line bg-white',
          'transition-[transform,box-shadow,border-color] duration-500',
          'hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_30px_60px_-40px_rgba(26,26,26,0.5)]',
          className,
        )}
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.75, ease: EASE, delay: (index % 3) * 0.1 }}
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
          <img
            src={project.image}
            alt={`${t(project.title)} — aperçu du projet`}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-ink/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute left-0 top-0 bg-ink px-3.5 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/75">
            {project.year}
          </span>
        </div>

        {/* Contenu */}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="eyebrow text-[0.625rem]">{t(project.category)}</p>

          <h3 className="mt-4 font-display text-lg font-bold uppercase leading-snug tracking-[0.01em] text-ink">
            {t(project.title)}
          </h3>

          <p className="mt-3.5 text-[0.8125rem] leading-[1.8] text-muted">
            {t(project.summary)}
          </p>

          {/* Liste à puces */}
          <ul className="mt-5 space-y-2">
            {project.bullets.slice(0, 3).map((bullet) => (
              <li
                key={bullet.en}
                className="flex items-start gap-2.5 text-[0.75rem] text-graphite"
              >
                <span aria-hidden className="mt-[0.45rem] size-1 shrink-0 bg-accent" />
                <span className="leading-relaxed">{t(bullet)}</span>
              </li>
            ))}
          </ul>

          {/* Stack */}
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="border border-line px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Pied : ouvrir le détail + liens externes */}
          <div className="mt-auto flex items-center justify-between gap-4 pt-7">
            <button
              type="button"
              onClick={() => setDetailOpen(true)}
              className="group/btn inline-flex items-center gap-2 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:text-accent"
            >
              {t({ fr: 'Lire la suite', en: 'Read more' })}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1"
                strokeWidth={1.8}
              />
            </button>

            <div className="flex items-center gap-2.5">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${t(project.title)} — GitHub`}
                  className="grid size-9 place-items-center border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  <Github aria-hidden className="size-4" strokeWidth={1.7} />
                </a>
              ) : null}
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${t(project.title)} — ${t({ fr: 'voir le site', en: 'view the site' })}`}
                  className="grid size-9 place-items-center border border-line text-muted transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
                >
                  <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.8} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.article>

      <ProjectModal
        project={detailOpen ? project : null}
        onClose={() => setDetailOpen(false)}
      />
    </>
  );
}
