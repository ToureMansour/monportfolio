import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { ServiceCardsLight } from '../components/sections/ServiceCards';
import { WorkProcedure } from '../components/sections/WorkProcedure';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TestimonialSlider } from '../components/ui/TestimonialSlider';
import { testimonials } from '../data/content';
import { useLang } from '../hooks/useLang';

export default function Services() {
  const { t, ui } = useLang();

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
