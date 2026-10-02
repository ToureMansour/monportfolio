import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { Modal } from './Modal';

type Props = {
  project: Project | null;
  onClose: () => void;
};

/**
 * Détail d'un projet. Le design ne prévoit pas de page projet dédiée,
 * le « Read more » ouvre donc cette modale (comme dans la version
 * précédente du site) plutôt que d'ajouter une 10e page.
 */
export function ProjectModal({ project, onClose }: Props) {
  const { t } = useLang();

  return (
    <Modal
      open={project !== null}
      onClose={onClose}
      size="fit"
      label={project ? t(project.title) : undefined}
    >
      {project ? (
        <article className="max-h-[86vh] overflow-y-auto">
          <div className="relative aspect-[16/10] w-full bg-charcoal">
            <img
              src={project.image}
              alt={`${t(project.title)} — aperçu du projet`}
              className="size-full object-cover"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="eyebrow eyebrow-light mb-3">{t(project.category)}</p>
              <h2 className="font-display text-2xl font-bold uppercase leading-tight text-white sm:text-3xl">
                {t(project.title)}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <dl className="grid gap-5 border-b border-line pb-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                  {t({ fr: 'Client', en: 'Client' })}
                </dt>
                <dd className="mt-1.5 text-sm text-ink">{t(project.client)}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                  {t({ fr: 'Année', en: 'Year' })}
                </dt>
                <dd className="mt-1.5 text-sm text-ink">{project.year}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                  {t({ fr: 'Stack', en: 'Stack' })}
                </dt>
                <dd className="mt-1.5 text-sm text-ink">{project.stack.join(' · ')}</dd>
              </div>
            </dl>

            <p className="mt-6 text-[0.9375rem] leading-[1.85] text-graphite">
              {t(project.summary)}
            </p>

            <ul className="mt-7 space-y-2.5">
              {project.bullets.map((bullet) => (
                <li key={bullet.en} className="flex items-start gap-3 text-sm text-graphite">
                  <span aria-hidden className="mt-[0.5rem] size-1.5 shrink-0 bg-accent" />
                  <span className="leading-relaxed">{t(bullet)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group/cta relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-ink px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:text-white hover:before:scale-x-100"
                >
                  <span className="relative z-10">
                    {t({ fr: 'Voir le projet', en: 'View project' })}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="relative z-10 size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                    strokeWidth={1.8}
                  />
                </a>
              ) : null}

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-13 items-center justify-center gap-2.5 border border-line px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-ink"
                >
                  <Github aria-hidden className="size-4" strokeWidth={1.7} />
                  GitHub
                </a>
              ) : null}
            </div>
          </div>
        </article>
      ) : null}
    </Modal>
  );
}
