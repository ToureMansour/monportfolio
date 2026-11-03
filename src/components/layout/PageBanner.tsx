import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';

type Props = {
  /** Titre de la page, déjà en capitales dans la source. */
  title: string;
  text: string;
  image?: string;
  className?: string;
};

/**
 * Bandeau de page sombre avec image de fond facultative et titre aligné à gauche.
 */
export function PageBanner({ title, text, image, className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // L'image monte plus lentement que le bandeau -> parallaxe
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1.24]);

  return (
    <section
      ref={ref}
      className={cn(
        'relative isolate flex min-h-[22rem] items-end overflow-hidden bg-ink sm:min-h-[26rem] lg:min-h-[30rem]',
        className,
      )}
    >
      {image ? (
        <>
          <motion.div className="absolute inset-0 -z-20" style={{ y }}>
            <motion.img
              src={image}
              alt=""
              aria-hidden
              loading="eager"
              decoding="async"
              style={{ scale }}
              className="size-full object-cover"
            />
          </motion.div>
          <div aria-hidden className="absolute inset-0 -z-10 scrim" />
        </>
      ) : null}

      <div className="container-x pb-14 pt-36 sm:pb-20 sm:pt-44">
        <motion.p
          className="eyebrow eyebrow-light mb-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        >
          {title}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-[clamp(2.25rem,1.2rem+5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.18 }}
          >
            {title}
          </motion.h1>
        </div>

        <motion.p
          className="mt-6 max-w-[58ch] text-[0.9375rem] leading-[1.85] text-white/65"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.34 }}
        >
          {text}
        </motion.p>
      </div>
    </section>
  );
}
