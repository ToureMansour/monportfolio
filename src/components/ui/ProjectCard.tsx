import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';

type Props = {
  project: Project;
  index?: number;
  className?: string;
};

export function ProjectCard({ project, index = 0, className }: Props) {
  const { t } = useLang();

  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{
        duration: 0.7,
        ease: EASE,
        delay: Math.min(index * 0.06, 0.24),
      }}
      className={`group overflow-hidden border border-line bg-white transition-colors duration-300 hover:border-ink ${className ?? ''}`}
    >
      <Link
        to={`/projects/${project.slug}`}
        aria-label={t(project.title)}
        className="flex h-full flex-col"
      >
        <div className="relative overflow-hidden bg-charcoal">
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
            viewport={viewportOnce}
            transition={{
              duration: 1,
              ease: EASE,
              delay: Math.min(index * 0.06, 0.24),
            }}
            className="aspect-[16/10] overflow-hidden"
          >
            <img
              src={project.image}
              alt={t(project.title)}
              loading="lazy"
              className="size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            />
          </motion.div>

          <span className="absolute left-0 top-0 bg-ink px-3 py-2 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white">
            {project.year}
          </span>

          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
          />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
            {t(project.category)}
          </p>

          <h2 className="mt-3 font-display text-2xl font-black uppercase leading-tight tracking-[-0.035em] text-ink transition-colors duration-300 group-hover:text-accent">
            {t(project.title)}
          </h2>

          <p className="mt-3 line-clamp-3 text-[0.8125rem] leading-[1.8] text-muted">
            {t(project.summary)}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((technology) => (
              <li
                key={technology}
                className="border border-line px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>

          <span className="mt-auto inline-flex items-center gap-3 pt-6 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-graphite">
            {t({ fr: 'Voir le projet', en: 'View project' })}
            <span className="flex size-9 items-center justify-center border border-line transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <ArrowUpRight className="size-4" />
            </span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
