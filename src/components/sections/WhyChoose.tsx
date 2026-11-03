import { motion } from 'motion/react';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { EASE, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { BulletList } from '../ui/BulletList';

type Props = {
  eyebrow: L;
  titleLines: string[];
  text: L;
  bullets: L[];
  image: string;
  imageAlt: L;
  /** `imageLeft` = image à gauche, texte à droite. */
  imageLeft?: boolean;
  className?: string;
};

export function WhyChoose({
  eyebrow,
  titleLines,
  text,
  bullets,
  image,
  imageAlt,
  imageLeft = true,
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
            className={cn(!imageLeft && 'lg:order-2')}
          >
            <img
              src={image}
              alt={t(imageAlt)}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
          </motion.div>

          <div className={cn(!imageLeft && 'lg:order-1')}>
            <motion.p
              className="eyebrow mb-5"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {t(eyebrow)}
            </motion.p>

            <h2 className="title-lg text-ink">
              {titleLines.map((line, i) => (
                <span key={line + i} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <motion.p
              className="mt-4 max-w-[54ch] text-[0.9375rem] leading-[1.85] text-muted"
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
