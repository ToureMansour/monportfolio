import { ProjectCard } from '../components/ui/ProjectCard';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { PrioritySection } from '../components/sections/PrioritySection';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projects } from '../data/content';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';

export default function Projects() {
  const { t, ui } = useLang();

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.projects.title)}
        text={t(ui.banner.projects.text)}
        image={ui.banner.projects.image}
      />

      {/* 2 — Section texte + images décalées */}
      <PrioritySection
        eyebrow={{ fr: 'Notre priorité', en: 'Our priority' }}
        titleLines={[
          t({ fr: 'Des projets qui', en: 'Projects that' }),
          t({ fr: 'tiennent la route', en: 'hold up' }),
        ]}
        text={{
          fr: 'Quatre produits livrés : deux plateformes web, une application mobile et un chatbot métier. Chaque projet part d’un périmètre écrit et se termine par une mise en production vérifiée.',
          en: 'Four shipped products: two web platforms, a mobile app and a domain chatbot. Each project starts with a written scope and ends with a verified deployment.',
        }}
        button={{ fr: 'Parler d’un projet', en: 'Discuss a project' }}
        buttonHref={`mailto:${site.email}`}
        className="pt-16 sm:pt-20"
      />

      {/* 3 — Grille 3 colonnes */}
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

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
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
