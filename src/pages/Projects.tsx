import { ProjectCard } from '../components/ui/ProjectCard';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projects } from '../data/content';
import { useLang } from '../hooks/useLang';

export default function Projects() {
  const { t, ui } = useLang();

  return (
    <>
      <PageBanner
        title={t(ui.banner.projects.title)}
        text={t(ui.banner.projects.text)}
        image={ui.banner.projects.image}
      />

      <section className="section-y bg-sand">
        <div className="container-x">
          <SectionHeading
            eyebrow={t({ fr: 'Projets sélectionnés', en: 'Selected projects' })}
            titleLines={[
              t({ fr: 'Projets', en: 'Recent' }),
              t({ fr: 'sélectionnés', en: 'projects' }),
            ]}
            titleClassName="title-lg text-ink"
            text={t({
              fr: 'Un aperçu de mes travaux récents en développement web, mobile et intelligence artificielle.',
              en: 'A look at my recent work in web, mobile and artificial intelligence development.',
            })}
            className="mb-14"
          />

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
