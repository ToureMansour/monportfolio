import { Check, MoveRight } from 'lucide-react';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { cn } from '../../lib/utils';
import { Reveal, Stagger, StaggerItem } from './Reveal';

type Props = {
  items: readonly L[];
  /** 1 colonne (mobile) ou 2 colonnes dès le breakpoint md. */
  columns?: 1 | 2;
  className?: string;
  /** `arrow` utilise une flèche, `check` une petite coche. */
  icon?: 'arrow' | 'check';
  light?: boolean;
};

/** Liste à puces sur 2 colonnes avec petites icônes. */
export function BulletList({
  items,
  columns = 2,
  className,
  icon = 'arrow',
  light = false,
}: Props) {
  const { t } = useLang();
  const Icon = icon === 'arrow' ? MoveRight : Check;

  return (
    <Stagger
      gap={0.08}
      className={cn(
        'grid gap-x-10 gap-y-3.5',
        columns === 2 && 'sm:grid-cols-2',
        className,
      )}
    >
      {items.map((item, i) => (
        <StaggerItem key={i} effect="fade">
          <div className="flex items-start gap-3">
            <Icon
              aria-hidden
              className={cn(
                'mt-[0.3rem] size-[0.9rem] shrink-0',
                light ? 'text-accent' : 'text-accent',
              )}
              strokeWidth={2.4}
            />
            <span
              className={cn(
                'text-[0.875rem] leading-relaxed',
                light ? 'text-white/75' : 'text-graphite',
              )}
            >
              {t(item)}
            </span>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
