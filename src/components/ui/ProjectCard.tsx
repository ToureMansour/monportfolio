import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useRef, type MouseEvent } from 'react';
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

  /* Inclinaison 3D + bulle « Voir » qui suit le curseur (souris uniquement). */
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 180, damping: 18 });
  const rotY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 180, damping: 18 });
  const bx = useSpring(useTransform(mx, [0, 1], ['0%', '100%']), { stiffness: 300, damping: 28 });
  const by = useSpring(useTransform(my, [0, 1], ['0%', '100%']), { stiffness: 300, damping: 28 });

  const glare = useTransform(
    [bx, by],
    ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(255,255,255,0.16), transparent 60%)`,
  );

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 34 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={cn('group border-b border-line', index === 0 && 'border-t', className)}
    >
      <Link
        to={`/projects/${project.slug}`}
        aria-label={t(project.title)}
        className="grid items-center gap-6 py-9 md:grid-cols-2 md:gap-14 md:py-12"
      >
        <div className={cn('[perspective:1200px]', reversed && 'md:order-2')}>
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX: rotX, rotateY: rotY }}
            className="relative overflow-hidden bg-charcoal shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] [transform-style:preserve-3d] md:cursor-none"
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
                className="size-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
              />
            </motion.div>

            {/* Reflet lumineux qui suit la souris */}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: glare,
              }}
            />

            {/* Bulle « Voir » qui suit le curseur (desktop) */}
            <motion.span
              aria-hidden
              style={{ left: bx, top: by }}
              className="pointer-events-none absolute z-10 hidden size-24 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-accent font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 md:grid"
            >
              {t({ fr: 'Voir', en: 'View' })}
            </motion.span>

            <span className="absolute left-0 top-0 bg-ink px-3 py-2 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-white">
              {String(index + 1).padStart(2, '0')}
            </span>

            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
            />
          </motion.div>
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

          <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-graphite/80">{t(project.summary)}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="border border-ink/10 bg-white/60 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-ink/60 transition-colors duration-300 group-hover:border-accent/30"
              >
                {tech}
              </li>
            ))}
          </ul>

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
