import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ui/ProjectCard';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projects } from '../data/content';
import type { L, ProjectTag } from '../data/types';
import { useLang } from '../hooks/useLang';
import { cn } from '../lib/utils';

const FILTERS: { id: 'all' | ProjectTag; label: L }[] = [
  { id: 'all', label: { fr: 'Tous', en: 'All' } },
  { id: 'web', label: { fr: 'Web', en: 'Web' } },
  { id: 'ia', label: { fr: 'IA', en: 'AI' } },
  { id: 'mobile', label: { fr: 'Mobile / PWA', en: 'Mobile / PWA' } },
];

export default function Projects() {
  const { t, ui } = useLang();
  const [filter, setFilter] = useState<'all' | ProjectTag>('all');

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    for (const p of projects) for (const tag of p.tags) c[tag] = (c[tag] ?? 0) + 1;
    return c;
  }, []);

  const visible = filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter));
  const filters = FILTERS.filter((f) => counts[f.id]);

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.projects.title)}
        text={t(ui.banner.projects.text)}
      />

      <section className="section-y bg-sand">
        <div className="container-x">
          <div className="mb-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={t({ fr: 'Projets sélectionnés', en: 'Selected projects' })}
              titleLines={[
                t({ fr: 'Projets', en: 'Recent' }),
                t({ fr: 'sélectionnés', en: 'projects' }),
              ]}
              titleClassName="title-lg text-ink"
              text={t({
                fr: 'Un aperçu de mes travaux récents en développement web, mobile et intelligence artificielle. Filtrez, survolez, ouvrez.',
                en: 'A look at my recent work in web, mobile and artificial intelligence. Filter, hover, open.',
              })}
            />

            <LayoutGroup id="project-filters">
              <div role="tablist" aria-label={t({ fr: 'Filtrer les projets', en: 'Filter projects' })} className="flex flex-wrap gap-2">
                {filters.map((f) => {
                  const selected = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setFilter(f.id)}
                      className={cn(
                        'relative flex h-11 items-center gap-2 border px-5 font-mono text-[0.625rem] uppercase tracking-[0.2em] transition-colors duration-300',
                        selected ? 'border-ink text-white' : 'border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink',
                      )}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="filter-pill"
                          className="absolute inset-0 -z-0 bg-ink"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      ) : null}
                      <span className="relative z-10">{t(f.label)}</span>
                      <span className={cn('relative z-10', selected ? 'text-accent' : 'text-ink/35')}>
                        {String(counts[f.id]).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          <motion.div layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, i) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProjectCard project={project} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
