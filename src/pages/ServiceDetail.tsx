import { ArrowLeft, ArrowUpRight, Check, Clock, MessageCircle, Wallet } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { BulletList } from '../components/ui/BulletList';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { services, site } from '../data/site';
import { useLang } from '../hooks/useLang';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t, ui } = useLang();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <NotFound />;

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 5);
  const whatsappText = encodeURIComponent(
    t({
      fr: `Bonjour Mansour, je suis intéressé par votre service « ${service.title.fr} ».`,
      en: `Hello Mansour, I am interested in your "${service.title.en}" service.`,
    }),
  );

  return (
    <>
      <PageBanner
        title={t(service.title)}
        text={t(service.text)}
        image={ui.banner.services.image}
      />

      <section className="section-y bg-white">
        <div className="container-x">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-accent"
          >
            <ArrowLeft aria-hidden className="size-4" strokeWidth={1.8} />
            {t({ fr: 'Tous les services', en: 'All services' })}
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
            {/* Contenu principal */}
            <div>
              <div className="max-w-[62ch]">
                <SectionHeading
                  eyebrow={t({ fr: 'La prestation', en: 'The service' })}
                  titleLines={[t({ fr: 'En détail', en: 'In detail' })]}
                  titleClassName="title-lg text-ink"
                  text={t(service.intro)}
                />
              </div>

              <Reveal className="mt-12">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.02em] text-ink">
                  {t({ fr: 'Ce qui est proposé', en: 'What is included' })}
                </h2>
                <BulletList items={service.offerings} columns={2} className="mt-6" icon="check" />
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.02em] text-ink">
                  {t({ fr: 'Comment ça se passe', en: 'How it works' })}
                </h2>
                <ol className="mt-6 space-y-4 border-l border-line pl-7">
                  {service.process.map((step, i) => (
                    <li key={step.en} className="relative">
                      <span
                        aria-hidden
                        className="absolute -left-[2.1rem] top-0 grid size-7 place-items-center border border-line bg-white font-mono text-[0.625rem] text-accent"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[0.875rem] leading-relaxed text-graphite">
                        {t(step)}
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.02em] text-ink">
                  {t({ fr: 'Ce qu’il faut fournir', en: 'What you need to provide' })}
                </h2>
                <BulletList
                  items={service.requirements}
                  columns={1}
                  className="mt-6"
                  icon="arrow"
                />
              </Reveal>
            </div>

            {/* Encadré tarif + contact */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="bg-ink p-7 text-white sm:p-8">
                <p className="eyebrow eyebrow-light">
                  {t({ fr: 'Tarif & délai', en: 'Price & timeline' })}
                </p>

                <dl className="mt-7 space-y-6">
                  <div className="flex items-start gap-3">
                    <Wallet aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.8} />
                    <div>
                      <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-white/45">
                        {t({ fr: 'Tarif indicatif', en: 'Indicative price' })}
                      </dt>
                      <dd className="mt-1 text-[0.9375rem] leading-relaxed text-white/85">
                        {t(service.pricing)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.8} />
                    <div>
                      <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-white/45">
                        {t({ fr: 'Délai', en: 'Timeline' })}
                      </dt>
                      <dd className="mt-1 text-[0.9375rem] leading-relaxed text-white/85">
                        {t(service.duration)}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 space-y-3">
                  <a
                    href={`${site.whatsapp}?text=${whatsappText}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/wa relative flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-white/20 px-6 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:before:scale-x-100"
                  >
                    <MessageCircle aria-hidden className="relative z-10 size-4" strokeWidth={1.8} />
                    <span className="relative z-10">
                      {t({ fr: 'Discuter sur WhatsApp', en: 'Chat on WhatsApp' })}
                    </span>
                  </a>

                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(t(service.title))}`}
                    className="flex items-center justify-center gap-2 py-2 text-sm text-white/70 transition-colors duration-300 hover:text-accent"
                  >
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="mt-8 border border-line p-7">
                <h2 className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                  {t({ fr: 'Autres services', en: 'Other services' })}
                </h2>
                <ul className="mt-5 space-y-3">
                  {others.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="group/link flex items-center justify-between gap-3 text-[0.8125rem] text-graphite transition-colors duration-300 hover:text-accent"
                      >
                        <span className="flex items-center gap-2">
                          <Check aria-hidden className="size-3.5 text-accent" strokeWidth={2.4} />
                          {t(item.title)}
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 shrink-0 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          strokeWidth={1.8}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
