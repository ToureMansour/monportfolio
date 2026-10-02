import { useLang } from '../hooks/useLang';
import { Hero } from '../components/sections/Hero';import { ServiceCards } from '../components/sections/ServiceCards';
import { PerfectTeam } from '../components/sections/PerfectTeam';
import { WorkProcedure } from '../components/sections/WorkProcedure';
import { ImageStrip } from '../components/sections/ImageStrip';
import { PrioritySection } from '../components/sections/PrioritySection';
import { WhyChoose } from '../components/sections/WhyChoose';
import { LogoStrip } from '../components/layout/LogoStrip';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TestimonialSlider } from '../components/ui/TestimonialSlider';
import { testimonials } from '../data/content';
import { site } from '../data/site';

export default function Home() {
  const { t } = useLang();

  return (
    <>
      {/* 1 — Hero plein écran */}
      <Hero
        titleLines={[
          t({ fr: 'Je conçois', en: 'I design' }),
          t({ fr: 'des produits', en: 'digital products' }),
          t({ fr: 'qui tiennent', en: 'built to last' }),
        ]}
        text={t({
          fr: 'Développeur backend Laravel et Node, et développeur web et mobile. Je transforme des besoins complexes en APIs robustes et en interfaces sobres, depuis Abomey-Calavi.',
          en: 'Laravel and Node backend developer, and web and mobile developer. I turn complex requirements into robust APIs and clean interfaces, based in Abomey-Calavi.',
        })}
        primaryLabel={t({ fr: 'Voir mes projets', en: 'View my projects' })}
        primaryTo="/projects"
        secondaryLabel={t({ fr: 'Télécharger mon CV', en: 'Download my CV' })}
        secondaryHref={site.cv}
        secondaryDownload
        scrollLabel={t({ fr: 'Faire défiler', en: 'Scroll' })}
      />

      {/* 2 — Cartes de services qui chevauchent le bas du hero */}
      <ServiceCards className="relative z-10 -mt-16 sm:-mt-20" />

      {/* 3 — Perfect team */}
      <PerfectTeam
        eyebrow={{ fr: 'À propos', en: 'About us' }}
        titleLines={[
          t({ fr: 'Le bon profil', en: 'The right profile' }),
          t({ fr: 'pour votre projet', en: 'for your project' }),
        ]}
        text={{
          fr: 'Je travaille seul ou en petite équipe, selon la taille du projet. Dans les deux cas, vous obtenez le même niveau d’exigence : un code lisible, un périmètre écrit, et une mise en production qui ne demande pas de heroes.',
          en: 'I work solo or in a small team, depending on project size. Either way you get the same level of rigour: readable code, a written scope, and a deployment that requires no heroism.',
        }}
        bullets={[
          { fr: 'Architecture modulaire et testée', en: 'Modular, tested architecture' },
          { fr: 'APIs REST documentées en OpenAPI', en: 'REST APIs documented in OpenAPI' },
          { fr: 'Interfaces React et React Native', en: 'React and React Native interfaces' },
          { fr: 'Intégration d’intelligence artificielle', en: 'Artificial intelligence integration' },
          { fr: 'Déploiement et accompagnement', en: 'Deployment and support' },
          { fr: 'Formation de votre équipe', en: 'Training for your team' },
        ]}
        image="/images/placeholders/about-large.svg"
        imageAlt={{ fr: 'Mansour Touré au travail', en: 'Mansour Touré working' }}
        imageLeft
        className="pt-10 sm:pt-16"
      />

      {/* 4 — Our Work Procedure */}
      <WorkProcedure
        eyebrow={t({ fr: 'Notre méthode', en: 'Our process' })}
        titleLines={[
          t({ fr: 'Notre méthode', en: 'Our work procedure' }),
          t({ fr: 'de travail', en: 'step by step' }),
        ]}
        text={t({
          fr: 'Trois étapes, toujours les mêmes. C’est ce qui permet de verrouiller un délai et un coût avant la première ligne de code.',
          en: 'Three steps, always the same. It is what lets you lock the deadline and the cost before the first line of code.',
        })}
      />

      {/* 5 — Bande de 6 miniatures */}
      <ImageStrip />

      {/* 6 — Section priorité */}
      <PrioritySection
        eyebrow={{ fr: 'Notre priorité', en: 'Our priority' }}
        titleLines={[
          t({ fr: 'La qualité avant', en: 'Quality before' }),
          t({ fr: 'la quantité', en: 'quantity' }),
        ]}
        text={{
          fr: 'Je préfère livrer moins de fonctionnalités, mais justes. Un produit que votre équipe comprend, teste et fait évoluer, vaut mieux qu’un catalogue de fonctions que personne n’ose toucher.',
          en: 'I prefer shipping fewer features, but correct ones. A product your team understands, tests and evolves is worth more than a catalogue of features nobody dares touch.',
        }}
        button={{ fr: 'Démarrer la conversation', en: 'Start the conversation' }}
        buttonHref={`mailto:${site.email}`}
        className="pt-20 sm:pt-24"
      />

      {/* 7 — Why choose our services (vidéo) */}
      <WhyChoose
        eyebrow={{ fr: 'Pourquoi me choisir', en: 'Why choose me' }}
        titleLines={[
          t({ fr: 'Pourquoi choisir', en: 'Why choose' }),
          t({ fr: 'mes services', en: 'my services' }),
        ]}
        text={{
          fr: 'Parce que je ne livre pas du code, je livre un produit que quelqu’un peut maintenir sans moi. Voici ce que cela change concrètement.',
          en: 'Because I do not deliver code, I deliver a product someone can maintain without me. Here is what that changes in practice.',
        }}
        bullets={[
          { fr: 'Devis ferme par phase', en: 'Fixed price per phase' },
          { fr: 'Suivi hebdomadaire asynchrone', en: 'Weekly asynchronous updates' },
          { fr: 'Documentation et transfert', en: 'Documentation and handover' },
          { fr: 'Revue de code systématique', en: 'Systematic code review' },
          { fr: 'Tests sur les parcours critiques', en: 'Tests on critical flows' },
          { fr: 'Déploiement reproductible', en: 'Reproducible deployment' },
        ]}
        videoLeft
      />

      {/* 8 — Testimonials */}
      <section className="section-y bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <SectionHeading
              eyebrow={t({ fr: 'Avis clients', en: 'Testimonials' })}
              titleLines={[
                t({ fr: 'Nos clients', en: 'Our testimonials' }),
                t({ fr: 'parlent de nous', en: 'from best clients' }),
              ]}
              titleClassName="title-lg text-ink"
              text={t({
                fr: 'Trois clients, trois contextes différents, une constante : ils ont pu reprendre le projet sans moi.',
                en: 'Three clients, three different contexts, one constant: they were able to carry the project on without me.',
              })}
            />

            <TestimonialSlider items={testimonials} />
          </div>
        </div>
      </section>

      {/* 9 — Bandeau logos (CTA + footer gérés par <Layout />) */}
      <LogoStrip />
    </>
  );
}
