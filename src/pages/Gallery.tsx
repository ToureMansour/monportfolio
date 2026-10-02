import { AnimatePresence, motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { BulletList } from '../components/ui/BulletList';
import { Lightbox } from '../components/ui/Lightbox';
import { SectionHeading } from '../components/ui/SectionHeading';
import { VideoModal } from '../components/ui/VideoModal';
import { gallery, galleryCategories } from '../data/content';
import { useLang } from '../hooks/useLang';
import { EASE, viewportOnce } from '../lib/animations';
import { cn } from '../lib/utils';

export default function Gallery() {
  const { t, ui } = useLang();
  const [filter, setFilter] = useState<string>('all');
  const [active, setActive] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === 'all' ? gallery : gallery.filter((item) => item.category === filter)),
    [filter],
  );

  /* Changer de filtre peut réduire la liste : on referme la visionneuse et on
     remet l'index à zéro pour ne jamais pointer hors du tableau. */
  const selectFilter = (next: string) => {
    setFilter(next);
    setActive(null);
  };

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.gallery.title)}
        text={t(ui.banner.gallery.text)}
        image={ui.banner.gallery.image}
      />

      {/* 2 — Bloc vidéo + texte */}
      <section className="section-y bg-white">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.95, ease: EASE }}
            >
              <VideoModal
                poster="/images/placeholders/video-poster.svg"
                alt={t({
                  fr: 'Aperçu du travail en équipe',
                  en: 'Team work preview',
                })}
              />
            </motion.div>

            <div>
              <SectionHeading
                eyebrow={t({ fr: 'En équipe', en: 'With a team' })}
                titleLines={[
                  t({ fr: 'Voir notre', en: 'See our' }),
                  t({ fr: 'équipe au travail', en: 'team at work' }),
                ]}
                titleClassName="title-md text-ink"
                text={t({
                  fr: 'Six personnes, une méthode, des revues de code systématiques. Voici comment une demande passe de l’idée à la production.',
                  en: 'Six people, one method, systematic code reviews. Here is how a request travels from idea to production.',
                })}
              />
              <BulletList
                items={[
                  { fr: 'Cadrage écrit avant devis', en: 'Written scope before quoting' },
                  { fr: 'Revue de code à chaque merge', en: 'Code review on every merge' },
                  { fr: 'Démonstration à la fin de chaque sprint', en: 'Demo at the end of each sprint' },
                  { fr: 'Transfert de compétences obligatoire', en: 'Mandatory knowledge transfer' },
                ]}
                columns={2}
                className="mt-8"
                icon="check"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Our recent work : filtre + galerie asymétrique */}
      <section className="section-y bg-sand">
        <div className="container-x">
          <SectionHeading
            eyebrow={t({ fr: 'Galerie', en: 'Gallery' })}
            titleLines={[
              t({ fr: 'Nos réalisations', en: 'Our recent' }),
              t({ fr: 'récentes', en: 'work' }),
            ]}
            titleClassName="title-lg text-ink"
            text={t({
              fr: 'Interfaces, écrans produits et schémas d’architecture. Cliquez sur une image pour l’ouvrir en grand.',
              en: 'Interfaces, product screens and architecture diagrams. Click an image to open it full size.',
            })}
            className="mb-12"
          />

          {/* Filtre par catégorie */}
          <div
            className="mb-10 flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label={t({ fr: 'Filtrer par catégorie', en: 'Filter by category' })}
          >
            {galleryCategories.map((cat) => {
              const activeCat = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectFilter(cat.id)}
                  aria-pressed={activeCat}
                  className={cn(
                    'relative overflow-hidden border px-5 py-2.5 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300',
                    activeCat
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white text-ink/70 hover:border-ink hover:text-ink',
                  )}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>

          {/* Grille asymétrique */}
          <motion.ul
            layout
            className="grid auto-rows-[13rem] grid-cols-2 gap-4 sm:auto-rows-[15rem] lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((item, i) => (
                <motion.li
                  key={item.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className={cn(
                    'group relative',
                    item.span === 'tall' && 'row-span-2',
                    item.span === 'wide' && 'col-span-2',
                    item.span === 'normal' && 'col-span-1',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="relative size-full overflow-hidden bg-charcoal"
                    aria-label={`${t({ fr: 'Agrandir', en: 'Zoom' })} — ${t(item.alt)}`}
                  >
                    <img
                      src={item.src}
                      alt={t(item.alt)}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover grayscale transition-[transform,filter] duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:grayscale-0"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-ink/30 transition-colors duration-500 group-hover:bg-ink/15"
                    />
                    <span className="pointer-events-none absolute inset-0 grid place-items-center">
                      <span className="grid size-11 scale-75 place-items-center border border-white/40 text-white opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                        <Maximize2 aria-hidden className="size-4" strokeWidth={1.7} />
                      </span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>

      <Lightbox
        items={visible.map((item) => ({
          src: item.src,
          alt: item.alt,
          caption: item.alt,
        }))}
        index={active !== null && active < visible.length ? active : null}
        onIndexChange={setActive}
        onClose={() => setActive(null)}
      />

      <LogoStrip />
    </>
  );
}
