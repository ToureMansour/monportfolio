import { motion } from 'motion/react';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';

const STRIP = [
  { src: '/images/placeholders/strip-1.svg', alt: { fr: 'Interface React', en: 'React interface' } },
  { src: '/llb-gestion.png', alt: { fr: 'Tableau de bord LLB Gestion', en: 'LLB Gestion dashboard' } },
  { src: '/images/placeholders/strip-3.svg', alt: { fr: 'Schéma d’architecture', en: 'Architecture diagram' } },
  { src: '/devcommande.png', alt: { fr: 'Application DevCommande', en: 'DevCommande app' } },
  { src: '/images/placeholders/strip-5.svg', alt: { fr: 'Console d’administration', en: 'Administration console' } },
  { src: '/mediconseil.png', alt: { fr: 'Chatbot MediConseil', en: 'MediConseil chatbot' } },
];

/** Bande de 6 miniatures alignées pleine largeur, décalées verticalement. */
export function ImageStrip({ className }: { className?: string }) {
  const { t } = useLang();

  return (
    <section
      className={cn('overflow-hidden bg-ink py-14 sm:py-16', className)}
      aria-label={t({ fr: 'Aperçu du travail', en: 'Work preview' })}
    >
      <div className="container-x">
        <motion.div
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {STRIP.map((item, i) => (
            <motion.div
              key={item.src + i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
              }}
              // Décalage vertical alterné pour un rythme éditorial
              className={cn(
                'group relative overflow-hidden',
                i % 2 === 1 && 'lg:translate-y-8',
                i % 3 === 2 && 'lg:translate-y-4',
              )}
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={t(item.alt)}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover grayscale transition-[transform,filter] duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:grayscale-0"
                />
              </div>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-ink/35 transition-opacity duration-500 group-hover:opacity-0"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
