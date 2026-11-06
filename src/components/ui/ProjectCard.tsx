import { motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';

type Props = {
  project: Project;
  index?: number;
  className?: string;
};

/**
 * Ligne projet éditoriale : uniquement la couverture et le nom,
 * dans une composition alternée. Le détail vit sur sa propre page.
 */
export function ProjectCard({ project, index = 0, className }: Props) {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, viewportOnce);
  const reversed = index % 2 === 1;
  const delay = Math.min(index * 0.06, 0.24);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 34 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={cn('group border-b border-line first:border-t', className)}
    >
      <Link
        to={`/projects/${project.slug}`}
        aria-label={t(project.title)}
        className="grid items-center gap-6 py-9 md:grid-cols-2 md:gap-14 md:py-12"
      >
        <div
          className={cn(
            'relative overflow-hidden bg-charcoal',
            reversed && 'md:order-2',
          )}
        >
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={
              inView
                ? { clipPath: 'inset(0 0 0% 0)' }
                : { clipPath: 'inset(0 0 100% 0)' }
            }
            transition={{ duration: 1, ease: EASE, delay }}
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
            {String(index + 1).padStart(2, '0')}
          </span>

          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
          />
        </div>

        <div className={cn('md:px-2', reversed && 'md:order-1')}>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.24em] text-muted">
            {t(project.category)}
            <span aria-hidden className="mx-2 text-line">
              ·
            </span>
            {project.year}
          </p>

          <h2 className="mt-4 font-display text-[clamp(2.25rem,6vw,4.75rem)] font-black uppercase leading-[0.88] tracking-[-0.035em] text-ink transition-colors duration-300 group-hover:text-accent">
            {t(project.title)}
          </h2>

          <span className="mt-7 inline-flex items-center gap-3 font-mono text-[0.625rem] uppercase tracking-[0.24em] text-graphite">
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
