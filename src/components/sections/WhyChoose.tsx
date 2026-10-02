import { motion } from 'motion/react';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { BulletList } from '../ui/BulletList';
import { VideoModal } from '../ui/VideoModal';

type Props = {
  eyebrow: L;
  titleLines: string[];
  text: L;
  bullets: L[];
  /** `videoLeft` = vignette à gauche, texte à droite. */
  videoLeft?: boolean;
  poster?: string;
  videoSrc?: string;
  className?: string;
};

/**
 * « Why choice our services » : grande vignette vidéo avec bouton play
 * central (modale) d'un côté, titre + liste à puces de l'autre.
 */
export function WhyChoose({
  eyebrow,
  titleLines,
  text,
  bullets,
  videoLeft = true,
  poster = '/images/placeholders/video-poster.svg',
  videoSrc,
  className,
}: Props) {
  const { t } = useLang();

  return (
    <section className={cn('section-y bg-sand', className)}>
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.95, ease: EASE }}
          >
            <VideoModal
              poster={poster}
              alt={t({ fr: 'Aperçu vidéo de la méthode', en: 'Method video preview' })}
              src={videoSrc}
            />
          </motion.div>

          <div className={cn(!videoLeft && 'lg:order-1')}>
            <motion.p
              className="eyebrow mb-5"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {t(eyebrow)}
            </motion.p>

            <div className="overflow-hidden">
              <motion.h2
                className="title-lg text-ink"
                initial={{ y: '110%' }}
                whileInView={{ y: '0%' }}
                viewport={viewportOnce}
                transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
              >
                {titleLines.map((line, i) => (
                  <span key={line + i} className="block">
                    {line}
                  </span>
                ))}
              </motion.h2>
            </div>

            <motion.p
              className="mt-6 max-w-[54ch] text-[0.9375rem] leading-[1.85] text-muted"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, ease: EASE, delay: 0.22 }}
            >
              {t(text)}
            </motion.p>

            <BulletList items={bullets} columns={2} className="mt-9" icon="check" />
          </div>
        </div>
      </div>
    </section>
  );
}
