import { MessageCircle } from 'lucide-react';
import { useLang } from '../hooks/useLang';
import { Hero } from '../components/sections/Hero';
import { ServiceCards } from '../components/sections/ServiceCards';
import { PerfectTeam } from '../components/sections/PerfectTeam';
import { WorkProcedure } from '../components/sections/WorkProcedure';
import { ImageStrip } from '../components/sections/ImageStrip';
import { PrioritySection } from '../components/sections/PrioritySection';
import { WhyChoose } from '../components/sections/WhyChoose';
import { LogoStrip } from '../components/layout/LogoStrip';
import { Accordion } from '../components/ui/Accordion';
import { SectionHeading } from '../components/ui/SectionHeading';
import { faqHome } from '../data/faq';
import { site } from '../data/site';

export default function Home() {
  const { t, ui } = useLang();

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
          fr: 'Développeur web full stack, spécialisé PHP/Laravel et React. Je transforme des besoins complexes en APIs robustes et en interfaces intuitives, depuis Abomey-Calavi.',
          en: 'Full stack web developer, specialised in PHP/Laravel and React. I turn complex requirements into robust APIs and intuitive interfaces, based in Abomey-Calavi.',
        })}
        primaryLabel={t({ fr: 'Voir mes projets', en: 'View my projects' })}
        primaryTo="/projects"
        secondaryLabel={t({ fr: 'Télécharger mon CV', en: 'Download my CV' })}
        secondaryHref={site.cv}
        secondaryDownload
        scrollLabel={t(ui.common.scroll)}
      />

      {/* 2 — Cartes de services qui chevauchent le bas du hero */}
      <ServiceCards
        className="relative z-10 -mt-16 sm:-mt-20"
        heading
        limit={3}
        viewAll
      />

      {/* 3 — Perfect team */}
      <PerfectTeam
        eyebrow={{ fr: 'À propos', en: 'About us' }}
        titleLines={[
          t({ fr: 'Le bon profil', en: 'The right profile' }),
          t({ fr: 'pour votre projet', en: 'for your project' }),
        ]}
        text={{
          fr: 'Développeur web full stack spécialisé PHP/Laravel et React, je travaille seul ou en petite équipe selon la taille du projet. Dans les deux cas, vous obtenez le même niveau d’exigence : un code lisible, un périmètre écrit et une mise en production maîtrisée.',
          en: 'A full stack web developer specialised in PHP/Laravel and React, I work solo or in a small team depending on project size. Either way you get the same level of rigour: readable code, a written scope and a controlled deployment.',
        }}
        bullets={[
          { fr: 'PHP, Laravel & Node.js', en: 'PHP, Laravel & Node.js' },
          { fr: 'React, React Native & TypeScript', en: 'React, React Native & TypeScript' },
          { fr: 'APIs REST & architecture en couches', en: 'REST APIs & layered architecture' },
          { fr: 'MySQL, PostgreSQL & SQL Server', en: 'MySQL, PostgreSQL & SQL Server' },
          { fr: 'Docker & notions CI/CD', en: 'Docker & CI/CD basics' },
          { fr: 'Assistants IA & documentation', en: 'AI assistants & documentation' },
        ]}
        image={site.profileHome}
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
        buttonHref={site.whatsapp}
        firstImage="/images/home/priority-workspace.jpg"
        firstImageAlt={{ fr: 'Développeur noir travaillant sur son ordinateur portable', en: 'Black developer working on his laptop' }}
        secondImage="/images/home/priority-teamwork.jpg"
        secondImageAlt={{ fr: 'Développeuse noire et développeur noir travaillant ensemble sur du code', en: 'Black woman and man developers collaborating on code' }}
        className="pt-20 sm:pt-24"
      />

      {/* 7 — Pourquoi me choisir */}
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
        image="/images/home/method-review.jpg"
        imageAlt={{ fr: 'Développeuse noire travaillant sur son ordinateur portable', en: 'Black woman developer working on her laptop' }}
        imageLeft
      />

      {/* 8 — FAQ */}
      <section className="section-y bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={t({ fr: 'FAQ', en: 'FAQ' })}
                titleLines={[
                  t({ fr: 'Questions', en: 'Frequently' }),
                  t({ fr: 'fréquentes', en: 'asked questions' }),
                ]}
                titleClassName="title-lg text-ink"
                text={t({
                  fr: 'Les réponses aux questions qui reviennent le plus. Pour tout le reste, écrivez-moi directement sur WhatsApp.',
                  en: 'Answers to the most common questions. For anything else, message me directly on WhatsApp.',
                })}
              />

              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="group/wa mt-8 inline-flex h-12 items-center justify-center gap-2.5 border border-ink px-6 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <MessageCircle aria-hidden className="size-4" strokeWidth={1.8} />
                {t({ fr: 'Une autre question ? WhatsApp', en: 'Another question? WhatsApp' })}
              </a>
            </div>

            <Accordion items={faqHome} defaultOpen={0} />
          </div>
        </div>
      </section>

      {/* 9 — Bandeau logos (CTA + footer gérés par <Layout />) */}
      <LogoStrip />
    </>
  );
}
