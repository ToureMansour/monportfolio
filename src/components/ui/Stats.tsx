import { useCountUp } from '../../hooks/useCountUp';
import type { L } from '../../data/types';
import { useLang } from '../../hooks/useLang';
import { cn } from '../../lib/utils';
import { Stagger, StaggerItem } from './Reveal';

type Stat = { value: number; suffix: string; label: L };

type Props = {
  items: readonly Stat[];
  className?: string;
  light?: boolean;
};

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, display } = useCountUp(value);
  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/** Les 3 statistiques 15Y / 25+ / 500+ avec compteurs animés. */
export function Stats({ items, className, light = false }: Props) {
  const { t } = useLang();

  return (
    <Stagger
      gap={0.14}
      className={cn('grid grid-cols-1 gap-8 sm:grid-cols-3', className)}
    >
      {items.map((stat, i) => (
        <StaggerItem key={i} effect="lift">
          <div
            className={cn(
              'border-t pt-5',
              light ? 'border-white/15' : 'border-line',
            )}
          >
            <div
              className={cn(
                'font-display text-[2.25rem] font-bold leading-none tracking-tight sm:text-[2.75rem]',
                light ? 'text-white' : 'text-ink',
              )}
            >
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <p
              className={cn(
                'mt-2.5 text-[0.75rem] uppercase tracking-[0.16em]',
                light ? 'text-white/55' : 'text-muted',
              )}
            >
              {t(stat.label)}
            </p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
