import { motion } from 'motion/react';
import { ArrowUpRight, Cpu, Monitor, Server, Wrench } from 'lucide-react';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { ServiceCardsLight } from '../components/sections/ServiceCards';
import { WorkProcedure } from '../components/sections/WorkProcedure';
import { BulletList } from '../components/ui/BulletList';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TestimonialSlider } from '../components/ui/TestimonialSlider';
import { VideoModal } from '../components/ui/VideoModal';
import { expertise, testimonials, vision } from '../data/content';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { EASE, viewportOnce } from '../lib/animations';
import type { L } from '../data/types';

const EXPERTISE_ICONS = { monitor: Monitor, server: Server, cpu: Cpu, wrench: Wrench } as const;

type FeatureBlock = {
  eyebrow: L;
  titleLines: string[];
  text: L;
  bullets: L[];
  /** `mediaLeft` = média à gauche, texte à droite. */
  mediaLeft: boolean;
  poster: string;
  ratio: string;
};

export default function Services() {
  const { t, ui } = useLang();

  const blocks: FeatureBlock[] = [
    {
      eyebrow: { fr: 'Conseil', en: 'Consultation' },
      titleLines: [
        t({ fr: 'Conseil en conception', en: 'Design consultation' }),
        t({ fr: 'de produits', en: 'for software products' }),
      ],
      text: {
        fr: 'Avant d’écrire la première ligne, on clarifie le besoin. Ateliers de cadrage, audit de l’existant, schéma de données et backlog priorisé : vous repartez avec une direction claire et un coût engagé.',
        en: 'Before writing the first line, we clarify the need. Scoping workshops, existing system audit, data model and a prioritised backlog: you leave with a clear direction and a committed cost.',
      },
      bullets: [
        { fr: 'Atelier de cadrage d’une semaine', en: 'One-week scoping workshop' },
        { fr: 'Audit de code existant', en: 'Existing code audit' },
        { fr: 'Schéma de données validé', en: 'Validated data model' },
        { fr: 'Backlog priorisé par valeur', en: 'Backlog prioritised by value' },
      ],
      mediaLeft: true,
      poster: '/images/placeholders/services-a.svg',
      ratio: 'aspect-[4/3]',
    },
    {
      eyebrow: { fr: 'Réalisation', en: 'Build' },
      titleLines: [
        t({ fr: 'Applications web', en: 'Web applications' }),
        t({ fr: 'et mobiles', en: 'and mobile apps' }),
      ],
      text: {
        fr: 'React pour le web, React Native pour le mobile, Laravel ou Node pour l’API. Une stack cohérente, des tests sur les parcours critiques et une mise en production reproductible.',
        en: 'React on the web, React Native on mobile, Laravel or Node for the API. A coherent stack, tests on critical flows, and a reproducible deployment.',
      },
      bullets: [
        { fr: 'Design system et accessibilité', en: 'Design system and accessibility' },
        { fr: 'APIs REST documentées en OpenAPI', en: 'REST APIs documented in OpenAPI' },
        { fr: 'Tests automatisés sur les parcours clés', en: 'Automated tests on key flows' },
        { fr: 'Publication stores et CI/CD', en: 'Store release and CI/CD' },
      ],
      mediaLeft: false,
      poster: '/images/placeholders/services-b.svg',
      ratio: 'aspect-[4/3]',
    },
    {
      eyebrow: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
      titleLines: [
        t({ fr: 'Tout en un :', en: 'All in one:' }),
        t({ fr: 'produit, API et IA', en: 'product, API and AI' }),
      ],
      text: {
        fr: 'Recherche sémantique, recommandation, classification de demandes : j’intègre l’IA là où elle rend service, jamais comme argument marketing. Le modèle de données reste la pièce centrale.',
        en: 'Semantic search, recommendation, request classification: I integrate AI where it earns its place, never as a marketing argument. The data model stays central.',
      },
      bullets: [
        { fr: 'Recherche en langage naturel', en: 'Natural language search' },
        { fr: 'Recommandation de traitements', en: 'Treatment recommendations' },
        { fr: 'Classification automatique', en: 'Automatic classification' },
        { fr: 'Mesure du taux de reprise humaine', en: 'Human override rate measurement' },
      ],
      mediaLeft: true,
      poster: '/images/placeholders/services-c.svg',
      ratio: 'aspect-[4/3]',
    },
  ];

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.services.title)}
        text={t(ui.banner.services.text)}
        image={ui.banner.services.image}
      />

      {/* 2 — Cartes de services */}
      <ServiceCardsLight className="pt-16 sm:pt-20" />

      {/* 3 — Our Work Procedure */}
      <WorkProcedure
        eyebrow={t({ fr: 'Notre méthode', en: 'Our process' })}
        titleLines={[
          t({ fr: 'Notre méthode', en: 'Our work procedure' }),
          t({ fr: 'de travail', en: 'step by step' }),
        ]}
        text={t({
          fr: 'Trois étapes, toujours les mêmes, quel que soit le service. C’est ce qui permet de tenir un délai et un coût.',
          en: 'Three steps, always the same, whichever the service. It is what lets us hold a deadline and a cost.',
        })}
        className="bg-white"
      />

      {/* 4-6 — Trois blocs conseil / réalisation / IA, dispositions alternées */}
      {blocks.map((block, i) => (
        <section
          key={block.eyebrow.en}
          className={`section-y ${i % 2 === 0 ? 'bg-sand' : 'bg-white'}`}
        >
          <div className="container-x">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Média */}
              <motion.div
                className={block.mediaLeft ? '' : 'lg:order-2'}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 0.95, ease: EASE }}
              >
                <VideoModal
                  poster={block.poster}
                  alt={block.titleLines.join(' ')}
                  ratio={block.ratio}
                />
              </motion.div>

              {/* Texte */}
              <div className={block.mediaLeft ? '' : 'lg:order-1'}>
                <SectionHeading
                  eyebrow={t(block.eyebrow)}
                  titleLines={block.titleLines}
                  titleClassName="title-md text-ink"
                  text={t(block.text)}
                />

                <BulletList items={block.bullets} columns={2} className="mt-8" icon="check" />

                <a
                  href={`mailto:${site.email}`}
                  className="group/btn relative mt-9 inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-ink px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:text-white hover:before:scale-x-100"
                >
                  <span className="relative z-10">
                    {t({ fr: 'Demander un devis', en: 'Request a quote' })}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="relative z-10 size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    strokeWidth={1.8}
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* 7 — Expertise technique */}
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

      <LogoStrip />
    </>
  );
}
