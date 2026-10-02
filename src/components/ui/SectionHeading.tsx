import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Reveal, MaskLines } from './Reveal';

type Props = {
  eyebrow?: ReactNode;
  /** Découpe le titre en lignes masquées. */
  titleLines: string[];
  titleClassName?: string;
  titleAs?: 'h1' | 'h2' | 'h3';
  text?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
  eyebrowDelay?: number;
  children?: ReactNode;
};

/** Bloc d'en-tête de section : eyebrow + titre masqué + chapeau. */
export function SectionHeading({
  eyebrow,
  titleLines,
  titleClassName,
  titleAs = 'h2',
  text,
  align = 'left',
  light = false,
  className,
  eyebrowDelay = 0,
  children,
}: Props) {
  return (
    <div
      className={cn(
        'flex flex-col',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <Reveal
          delay={eyebrowDelay}
          className={cn('mb-5', align === 'center' && 'justify-center')}
        >
          <span className={cn('eyebrow', light && 'eyebrow-light')}>{eyebrow}</span>
        </Reveal>
      ) : null}

      <MaskLines
        as={titleAs}
        lines={titleLines}
        className={titleClassName ?? 'title-lg text-ink'}
        delay={0.08}
      />

      {text ? (
        <Reveal
          delay={0.22}
          className={cn(
            'mt-6 max-w-[54ch] text-[0.9375rem] leading-[1.85]',
            light ? 'text-white/65' : 'text-muted',
          )}
        >
          {text}
        </Reveal>
      ) : null}

      {children}
    </div>
  );
}
