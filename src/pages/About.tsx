import { ArrowUpRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { PerfectTeam } from '../components/sections/PerfectTeam';
import { PrioritySection } from '../components/sections/PrioritySection';
import { QuoteBanner } from '../components/sections/QuoteBanner';
import { TeamGrid } from '../components/sections/TeamGrid';
import { WhyChoose } from '../components/sections/WhyChoose';
import { WorkProcedure } from '../components/sections/WorkProcedure';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Stats } from '../components/ui/Stats';
import { education, experience, vision } from '../data/content';
import { site, stats } from '../data/site';
import { useLang } from '../hooks/useLang';

export default function About() {
  const { t, ui } = useLang();

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.about.title)}
        text={t(ui.banner.about.text)}
        image={ui.banner.about.image}
      />

      {/* 2 — Image + texte + listes + statistiques */}
      <PerfectTeam
        eyebrow={{ fr: 'Qui je suis', en: 'Who I am' }}
        titleLines={[
          t({ fr: 'Développeur backend', en: 'Backend developer' }),
          t({ fr: 'et mobile', en: 'and mobile' }),
        ]}
        text={{
          fr: 'Je suis Mansour Touré, développeur backend Laravel et Node et développeur web et mobile, basé à Abomey-Calavi. Diplômé en Système Informatique et Logiciel à l’ESM-BENIN, je construis des APIs robustes et des applications qui tiennent la production.',
          en: 'I am Mansour Touré, Laravel and Node backend developer and web and mobile developer, based in Abomey-Calavi. Graduate in Computer Systems and Software from ESM-BENIN, I build robust APIs and applications that survive production.',
        }}
        bullets={[
          { fr: 'Développement backend Laravel', en: 'Laravel backend development' },
          { fr: 'APIs REST et Node.js', en: 'REST APIs and Node.js' },
          { fr: 'Applications React Native', en: 'React Native applications' },
          { fr: 'Intégration d’IA', en: 'AI integration' },
          { fr: 'Bases de données MySQL', en: 'MySQL databases' },
          { fr: 'Déploiement et CI/CD', en: 'Deployment and CI/CD' },
        ]}
        image={site.profile}
        imageAlt={{ fr: 'Portrait de Mansour Touré', en: 'Portrait of Mansour Touré' }}
        imageLeft
        className="pt-16 sm:pt-20"
      />

      {/* Vision technique + parcours */}
      <section className="section-y bg-sand">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Vision */}
            <div>
              <SectionHeading
                eyebrow={t(vision.title)}
                titleLines={[
                  t({ fr: 'Ma vision', en: 'My vision' }),
                  t({ fr: 'technique', en: 'technical vision' }),
                ]}
                titleClassName="title-md text-ink"
                text={t(vision.text)}
              />

              <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
                <a
                  href={site.cv}
                  download
                  className="group/cv relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-ink px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:text-white hover:before:scale-x-100"
                >
                  <Download
                    aria-hidden
                    className="relative z-10 size-4 transition-transform duration-300 group-hover/cv:translate-y-0.5"
                    strokeWidth={1.8}
                  />
                  <span className="relative z-10">
                    {t({ fr: 'Télécharger mon CV', en: 'Download my CV' })}
                  </span>
                </a>

                <Link
                  to="/projects"
                  className="group/pj inline-flex h-13 items-center justify-center gap-2.5 border border-line px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-ink"
                >
                  {t({ fr: 'Voir mes projets', en: 'View my projects' })}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover/pj:translate-x-0.5 group-hover/pj:-translate-y-0.5"
                    strokeWidth={1.8}
                  />
                </Link>
              </Reveal>
            </div>

            {/* Parcours + formation */}
            <div className="border border-line bg-white p-7 sm:p-9">
              <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-muted">
                {t({ fr: 'Parcours & formation', en: 'Journey & education' })}
              </h2>

              <ol className="mt-8 space-y-8">
                {experience.map((item) => (
                  <li key={item.period.en} className="relative border-l border-line pl-7">
                    <span
                      aria-hidden
                      className="absolute -left-[5px] top-1.5 size-2.5 bg-accent"
                    />
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-accent">
                      {t(item.period)}
                    </p>
                    <h3 className="mt-2 font-display text-[0.9375rem] font-bold uppercase tracking-[0.02em] text-ink">
                      {t(item.role)}
                    </h3>
                    <p className="mt-1 text-[0.8125rem] text-muted">{t(item.company)}</p>
                    <ul className="mt-4 space-y-2">
                      {item.points.map((point) => (
                        <li
                          key={point.en}
                          className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-graphite"
                        >
                          <span aria-hidden className="mt-[0.5rem] size-1 shrink-0 bg-muted" />
                          <span>{t(point)}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}

                <li className="relative border-l border-accent pl-7">
                  <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 bg-accent" />
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-accent">
                    {education.year}
                  </p>
                  <h3 className="mt-2 font-display text-[0.9375rem] font-bold uppercase tracking-[0.02em] text-ink">
                    {t(education.degree)}
                  </h3>
                  <p className="mt-1 text-[0.8125rem] text-muted">
                    {t(education.field)} — {t(education.school)}
                  </p>
                </li>
              </ol>

              <Stats items={stats} className="mt-10" />
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Our Work Procedure */}
      <WorkProcedure
        eyebrow={t({ fr: 'Notre méthode', en: 'Our process' })}
        titleLines={[
          t({ fr: 'Notre méthode', en: 'Our work procedure' }),
          t({ fr: 'de travail', en: 'step by step' }),
        ]}
        text={t({
          fr: 'Les trois mêmes étapes que sur la page d’accueil, appliquées à chaque mission.',
          en: 'The same three steps as on the home page, applied to every engagement.',
        })}
        className="bg-white"
      />

      {/* 4 — We work with team */}
      <TeamGrid
        eyebrow={t({ fr: 'L’équipe', en: 'The team' })}
        titleLines={[
          t({ fr: 'Nous travaillons', en: 'We work' }),
          t({ fr: 'en équipe', en: 'with a team' }),
        ]}
        text={t({
          fr: 'Six personnes, des profils complémentaires, et une seule règle : personne ne doit être le seul à comprendre un module.',
          en: 'Six people, complementary profiles, and one rule: nobody should be the only one who understands a module.',
        })}
        className="bg-sand"
      />

      {/* 5 — Bannière citation + CALL NOW */}
      <QuoteBanner
        quote={{ fr: 'Le travail bien fait et la grande qualité sont ma priorité', en: 'Hard work and great quality are my priority' }}
        callLabel={{ fr: 'Appelez maintenant', en: 'Call now' }}
      />

      {/* 6 — Section priorité */}
      <PrioritySection
        eyebrow={{ fr: 'Notre priorité', en: 'Our priority' }}
        titleLines={[
          t({ fr: 'La qualité avant', en: 'Quality before' }),
          t({ fr: 'la quantité', en: 'quantity' }),
        ]}
        text={{
          fr: 'Je préfère livrer moins de fonctionnalités, mais justes. Un produit que votre équipe comprend et fait évoluer vaut mieux qu’un catalogue que personne n’ose toucher.',
          en: 'I prefer shipping fewer features, but correct ones. A product your team understands and evolves is worth more than a catalogue nobody dares touch.',
        }}
        button={{ fr: 'Travaillons ensemble', en: 'Let us work together' }}
        buttonHref={`mailto:${site.email}`}
      />

      {/* 7 — Why choice + vidéo */}
      <WhyChoose
        eyebrow={{ fr: 'Pourquoi me choisir', en: 'Why choose me' }}
        titleLines={[
          t({ fr: 'Pourquoi choisir', en: 'Why choose' }),
          t({ fr: 'mes services', en: 'my services' }),
        ]}
        text={{
          fr: 'Parce que je ne livre pas du code, je livre un produit que quelqu’un peut maintenir sans moi.',
          en: 'Because I do not deliver code, I deliver a product someone can maintain without me.',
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
        className="bg-sand"
      />

      <LogoStrip />
    </>
  );
}
