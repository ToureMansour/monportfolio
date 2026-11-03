import { motion } from 'motion/react';
import { Cpu, Monitor, Server, Wrench } from 'lucide-react';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { PerfectTeam } from '../components/sections/PerfectTeam';
import { QuoteBanner } from '../components/sections/QuoteBanner';
import { WorkProcedure } from '../components/sections/WorkProcedure';
import { SectionHeading } from '../components/ui/SectionHeading';
import { education, experience, expertise, interests, languages, vision } from '../data/content';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { EASE, viewportOnce } from '../lib/animations';

const EXPERTISE_ICONS = { monitor: Monitor, server: Server, cpu: Cpu, wrench: Wrench } as const;

export default function About() {
  const { t, ui } = useLang();

  return (
    <>
      <PageBanner
        title={t(ui.banner.about.title)}
        text={t(ui.banner.about.text)}
        image={ui.banner.about.image}
      />

      <PerfectTeam
        eyebrow={{ fr: 'Qui je suis', en: 'Who I am' }}
        titleLines={[
          t({ fr: 'Développeur web', en: 'Web developer' }),
          t({ fr: 'full stack', en: 'full stack' }),
        ]}
        text={{
          fr: 'Je suis Mansourou Touré, développeur web full stack basé à Abomey-Calavi. Spécialisé PHP/Laravel et React, je conçois des APIs REST, des applications web et mobiles, et je maintiens des produits existants avec la même exigence. Diplômé en Informatique à l’ESM Bénin, j’ai plus de 3 ans d’expérience professionnelle dans ce domaine.',
          en: 'I am Mansourou Touré, a full stack web developer based in Abomey-Calavi. Specialised in PHP/Laravel and React, I build REST APIs, web and mobile applications, and maintain existing products with the same care. A Computer Science graduate from ESM Benin, I have over 3 years of professional experience in this field.',
        }}
        bullets={[
          { fr: 'PHP, Laravel & Node.js', en: 'PHP, Laravel & Node.js' },
          { fr: 'React, React Native & TypeScript', en: 'React, React Native & TypeScript' },
          { fr: 'APIs REST & architecture en couches', en: 'REST APIs & layered architecture' },
          { fr: 'MySQL, PostgreSQL & SQL Server', en: 'MySQL, PostgreSQL & SQL Server' },
          { fr: 'Docker & notions CI/CD', en: 'Docker & CI/CD basics' },
          { fr: 'Assistants IA & documentation', en: 'AI assistants & documentation' },
        ]}
        image={site.profileAbout}
        imageAlt={{ fr: 'Portrait de Mansour Touré', en: 'Portrait of Mansour Touré' }}
        imageLeft
        withStats={false}
        socials={[
          { key: 'tiktok', label: 'TikTok', href: site.tiktok },
          { key: 'linkedin', label: 'LinkedIn', href: site.linkedin },
          { key: 'mail', label: 'Email', href: `mailto:${site.email}`, external: false },
          { key: 'github', label: 'GitHub', href: site.github },
        ]}
        className="pt-16 sm:pt-20"
      />

      <section className="section-y bg-sand">
        <div className="container-x">
          <div className="mx-auto max-w-5xl border border-line bg-white p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-muted">
                {t({ fr: 'Parcours & formation', en: 'Journey & education' })}
              </h2>
              <a
                href={site.cv}
                download
                className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
              >
                {t({ fr: 'Télécharger mon CV', en: 'Download my CV' })}
              </a>
            </div>

            <ol className="mt-8 grid gap-8 md:grid-cols-2">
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

              {education.map((item) => (
                <li key={item.year + item.degree.en} className="relative border-l border-accent pl-7">
                  <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 bg-accent" />
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-accent">
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-display text-[0.9375rem] font-bold uppercase tracking-[0.02em] text-ink">
                    {t(item.degree)}
                  </h3>
                  <p className="mt-1 text-[0.8125rem] text-muted">
                    {t(item.field)} — {t(item.school)}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-9 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                  {t({ fr: 'Langues', en: 'Languages' })}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {languages.map((language) => (
                    <li
                      key={language.name.en}
                      className="border border-line px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-graphite"
                    >
                      {t(language.name)} · {t(language.level)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                  {t({ fr: 'Centres d’intérêt', en: 'Interests' })}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <li
                      key={interest.en}
                      className="border border-line px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-graphite"
                    >
                      {t(interest)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <section className="section-y bg-sand">
        <div className="container-x">
          <SectionHeading
            eyebrow={t(vision.title)}
            titleLines={[
              t({ fr: 'Expertise', en: 'Technical' }),
              t({ fr: 'technique', en: 'expertise' }),
            ]}
            titleClassName="title-lg text-ink"
            text={t(vision.text)}
            className="mb-14"
          />

          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((group) => {
              const Icon = EXPERTISE_ICONS[group.icon];
              return (
                <motion.div
                  key={group.title.en}
                  className="group bg-white p-7 transition-colors duration-500 hover:bg-ink"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <span className="grid size-12 place-items-center border border-line text-ink transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 font-display text-[0.9375rem] font-bold uppercase tracking-[0.02em] text-ink transition-colors duration-500 group-hover:text-white">
                    {t(group.title)}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="border border-line px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted transition-colors duration-500 group-hover:border-white/15 group-hover:text-white/60"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <QuoteBanner
        quote={{ fr: 'Le travail bien fait et la grande qualité sont ma priorité', en: 'Hard work and great quality are my priority' }}
        callLabel={{ fr: 'Appelez maintenant', en: 'Call now' }}
      />

      <LogoStrip />
    </>
  );
}
