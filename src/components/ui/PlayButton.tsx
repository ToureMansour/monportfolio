import { Play } from 'lucide-react';
import { cn } from '../../lib/utils';

type Props = {
  onClick?: () => void;
  label?: string;
  className?: string;
  /** `light` pour poser le bouton sur une image déjà claire. */
  tone?: 'light' | 'dark';
  size?: 'md' | 'lg';
  /** `span` rend l'élément non interactif, à poser dans un bouton parent. */
  as?: 'button' | 'span';
};

/**
 * Bouton play avec ondes concentriques en boucle.
 * L'animation est neutralisée par prefers-reduced-motion (voir index.css).
 */
export function PlayButton({
  onClick,
  label,
  className,
  tone = 'light',
  size = 'lg',
  as: Tag = 'button',
}: Props) {
  const box = size === 'lg' ? 'size-20 sm:size-24' : 'size-14 sm:size-16';
  const icon = size === 'lg' ? 'size-7 sm:size-8' : 'size-5';

  const interactive =
    Tag === 'button'
      ? { type: 'button' as const, onClick, 'aria-label': label }
      : { 'aria-hidden': true as const };

  return (
    <Tag
      {...interactive}
      className={cn('group/play relative grid place-items-center', box, className)}
    >
      {/* Ondes concentriques */}
      <span aria-hidden className="absolute inset-0 grid place-items-center">
        <span
          className={cn(
            'absolute size-full rounded-full border motion-safe:animate-[ping_2.6s_cubic-bezier(0,0,0.2,1)_infinite]',
            tone === 'light' ? 'border-white/45' : 'border-ink/45',
          )}
        />
        <span
          className={cn(
            'absolute size-full rounded-full border motion-safe:animate-[ping_2.6s_cubic-bezier(0,0,0.2,1)_infinite] [animation-delay:0.9s]',
            tone === 'light' ? 'border-white/35' : 'border-ink/35',
          )}
        />
      </span>

      {/* Cœur */}
      <span
        className={cn(
          'relative grid place-items-center rounded-full border transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/play:scale-110 group-hover/play:border-accent group-hover/play:bg-accent',
          box,
          tone === 'light'
            ? 'border-white/80 bg-white/10 text-white backdrop-blur-sm'
            : 'border-ink/70 bg-ink/10 text-ink backdrop-blur-sm',
        )}
      >
        <Play
          aria-hidden
          className={cn(icon, 'translate-x-[1px] fill-current')}
          strokeWidth={1.5}
        />
      </span>
    </Tag>
  );
}
