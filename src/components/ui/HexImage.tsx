import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { RevealImage } from './RevealImage';

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Décale l'apparition pour créer un depth. */
  delay?: number;
};

/** Grande image découpée en hexagone (clip-path), apparaît en scale + fade. */
export function HexImage({ src, alt, className, delay = 0.2 }: Props) {
  return (
    <motion.div
      className={cn('clip-hex relative', className)}
      initial={{ opacity: 0, scale: 0.86, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {/* Lueur d'accent derrière l'hexagone */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 bg-accent/10 blur-2xl"
      />
      <RevealImage
        src={src}
        alt={alt}
        priority
        hover="scale"
        wrapperClassName="size-full"
        direction="bottom"
        className="grayscale"
      />
      {/* Voile ardoise pour rester dans la charte monochrome */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-ink/25 mix-blend-multiply" />
    </motion.div>
  );
}
