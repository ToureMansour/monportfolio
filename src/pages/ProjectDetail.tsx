import { ArrowLeft, ArrowUpRight, ExternalLink, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { LogoStrip } from '../components/layout/LogoStrip';
import { BulletList } from '../components/ui/BulletList';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projects } from '../data/content';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t } = useLang();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <NotFound />;

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const whatsappText = encodeURIComponent(
    t({
      fr: `Bonjour Mansour, j’ai vu votre projet « ${project.title.fr} » et j’aimerais en discuter.`,
      en: `Hello Mansour, I saw your "${project.title.en}" project and would like to discuss it.`,
    }),
  );

  return (
    <>
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden bg-ink">
        <img
          src={project.image}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover object-top opacity-55"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/10"
        />

        <div className="container-x pb-16 pt-40 text-white sm:pb-20">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 hover:text-accent"
          >
            <ArrowLeft aria-hidden className="size-4" strokeWidth={1.8} />
            {t({ fr: 'Tous les projets', en: 'All projects' })}
          </Link>

          <p className="mt-10 font-mono text-[0.625rem] uppercase tracking-[0.26em] text-accent">
            {t(project.category)}
            <span aria-hidden className="mx-2 text-white/30">
              ·
            </span>
            {project.year}
          </p>

          <h1 className="mt-4 font-display text-[clamp(3.5rem,12vw,9rem)] font-black uppercase leading-[0.84] tracking-[-0.045em]">
            {t(project.title)}
          </h1>

          <p className="mt-6 max-w-[56ch] text-[0.9375rem] leading-relaxed text-white/70">
            {t(project.summary)}
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={t({ fr: 'Le projet', en: 'The project' })}
              titleLines={[t({ fr: 'Ce que ça fait', en: 'What it does' })]}
              titleClassName="title-lg text-ink"
              text={t(project.summary)}
            />

            <Reveal className="mt-12">
              <h2 className="font-display text-lg font-bold uppercase tracking-[0.02em] text-ink">
                {t({ fr: 'Fonctionnalités clés', en: 'Key features' })}
              </h2>
              <BulletList items={project.bullets} columns={2} className="mt-6" icon="check" />
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="font-display text-lg font-bold uppercase tracking-[0.02em] text-ink">
                {t({ fr: 'Aperçu', en: 'Preview' })}
              </h2>
              <div className="mt-6 border border-line bg-paper p-2">
                <img
                  src={project.image}
                  alt={t(project.title)}
                  loading="lazy"
                  className="w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-ink p-7 text-white sm:p-8">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-accent">
                {t({ fr: 'Fiche projet', en: 'Project sheet' })}
              </p>

              <dl className="mt-7 space-y-5">
                <div>
                  <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/40">
                    {t({ fr: 'Client', en: 'Client' })}
                  </dt>
                  <dd className="mt-1 text-[0.875rem] text-white/85">{t(project.client)}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/40">
                    {t({ fr: 'Année', en: 'Year' })}
                  </dt>
                  <dd className="mt-1 text-[0.875rem] text-white/85">{project.year}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/40">
                    {t({ fr: 'Technologies', en: 'Technologies' })}
                  </dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/15 px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 space-y-3">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/btn relative flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-white/20 px-6 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:before:scale-x-100"
                  >
                    <ExternalLink aria-hidden className="relative z-10 size-4" strokeWidth={1.8} />
                    <span className="relative z-10">
                      {t({ fr: 'Voir le site', en: 'Visit website' })}
                    </span>
                  </a>
                ) : null}

                <a
                  href={`${site.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center justify-center gap-2 py-2 text-sm text-white/70 transition-colors duration-300 hover:text-accent"
                >
                  <MessageCircle aria-hidden className="size-4" strokeWidth={1.8} />
                  {t({ fr: 'Discuter du projet', en: 'Discuss the project' })}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="container-x py-14 sm:py-20">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.24em] text-muted">
            {t({ fr: 'Prochain projet', en: 'Next project' })}
          </p>
          <Link
            to={`/projects/${next.slug}`}
            className="group mt-5 grid items-center gap-6 sm:grid-cols-[1fr_auto]"
          >
            <h2 className="font-display text-[clamp(2.25rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-ink transition-colors duration-300 group-hover:text-accent">
              {t(next.title)}
            </h2>
            <span className="flex size-14 items-center justify-center border border-line transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <ArrowUpRight className="size-5" />
            </span>
          </Link>
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
