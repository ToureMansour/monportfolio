import { motion } from 'motion/react';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { Accordion } from '../components/ui/Accordion';
import { RevealImage } from '../components/ui/RevealImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { faqAsked, faqBlocks, faqTrending } from '../data/faq';
import { useLang } from '../hooks/useLang';
import { EASE, viewportOnce } from '../lib/animations';

export default function Faq() {
  const { t, ui } = useLang();

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.faq.title)}
        text={t(ui.banner.faq.text)}
        image={ui.banner.faq.image}
      />

      {/* 2 — Question answer trending weekly : image à gauche, accordéons à droite */}
      <section className="section-y bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              className="group"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.95, ease: EASE }}
            >
              <RevealImage
                src="/images/placeholders/faq-large.svg"
                alt={t({ fr: 'Illustration questions fréquentes', en: 'FAQ illustration' })}
                wrapperClassName="aspect-[3/4] w-full"
                className="grayscale transition-[filter] duration-700 group-hover:grayscale-0"
              />
            </motion.div>

            <div>
              <SectionHeading
                eyebrow={t({ fr: 'Cette semaine', en: 'This week' })}
                titleLines={[
                  t({ fr: 'Questions et réponses', en: 'Question and answer' }),
                  t({ fr: 'de la semaine', en: 'trending weekly' }),
                ]}
                titleClassName="title-md text-ink"
                text={t(faqBlocks.trending.text)}
              />
              <Accordion items={faqTrending} defaultOpen={0} className="mt-9" />
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Usually asked question clients : accordéons à gauche, image à droite */}
      <section className="section-y bg-sand">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={t({ fr: 'Clients', en: 'Clients' })}
                titleLines={[
                  t({ fr: 'Questions posées', en: 'Usually asked' }),
                  t({ fr: 'par mes clients', en: 'question clients' }),
                ]}
                titleClassName="title-md text-ink"
                text={t(faqBlocks.asked.text)}
              />
              <Accordion items={faqAsked} defaultOpen={null} className="mt-9" />
            </div>

            <motion.div
              className="group"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.95, ease: EASE }}
            >
              <RevealImage
                src="/images/placeholders/faq-side.svg"
                alt={t({ fr: 'Échange avec un client', en: 'Talking with a client' })}
                wrapperClassName="aspect-[3/4] w-full"
                className="grayscale transition-[filter] duration-700 group-hover:grayscale-0"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
