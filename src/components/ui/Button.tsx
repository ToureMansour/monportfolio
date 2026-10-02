import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ComponentProps, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

type Variant = 'solid' | 'outline' | 'light' | 'ghost';
type Size = 'sm' | 'md';

const base =
  'group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden font-display font-semibold uppercase tracking-[0.14em] transition-[transform,color,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:translate-y-px disabled:pointer-events-none disabled:opacity-45 whitespace-nowrap';

const variants: Record<Variant, string> = {
  // Fond noir, texte blanc
  solid:
    'bg-ink text-white border border-ink hover:text-ink hover:border-accent',
  // Contour noir sur fond clair
  outline:
    'bg-transparent text-ink border border-ink/25 hover:text-white hover:border-ink',
  // Contour clair sur fond sombre
  light:
    'bg-transparent text-white border border-white/35 hover:text-ink hover:border-accent',
  // Texte seul avec soulignement animé
  ghost: 'bg-transparent text-ink border border-transparent px-0 hover:text-accent',
};

const sizes: Record<Size, string> = {
  sm: 'h-11 px-6 text-[0.6875rem]',
  md: 'h-13 px-8 text-xs',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  /** Remplissage de la flèche / icône à droite. */
  trailing?: ReactNode;
};

export type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>;

/**
 * Le fond balaie de gauche à droite au survol via un pseudo-élément
 * `::before` animé en scaleX. Deux tons : l'accent pour `solid`,
 * le noir pour `outline` / `light`.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'solid', size = 'md', children, className, trailing, ...rest },
  ref,
) {
  const sweep =
    variant === 'solid'
      ? 'before:bg-accent'
      : variant === 'ghost'
        ? ''
        : 'before:bg-accent';

  return (
    <button
      ref={ref}
      className={cn(
        base,
        variants[variant],
        sizes[size],
        variant !== 'ghost' && sweep,
        'before:absolute before:inset-0 before:-z-0 before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100 motion-reduce:before:hidden',
        variant !== 'ghost' && 'relative z-0',
        '[&>span]:relative [&>span]:z-10',
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      {trailing ? <span className="[&>svg]:shrink-0">{trailing}</span> : null}
    </button>
  );
});

/** Même apparence, rendu en <Link> interne. */
export function ButtonLink({
  to,
  variant = 'solid',
  size = 'md',
  children,
  className,
  trailing,
  ...rest
}: CommonProps & { to: string } & Omit<
  ComponentProps<typeof Link>,
  'to' | 'className' | 'children'
>) {
  const sweep =
    variant === 'solid' || variant === 'ghost' ? 'before:bg-accent' : 'before:bg-accent';

  return (
    <Link
      to={to}
      className={cn(
        base,
        variants[variant],
        sizes[size],
        variant !== 'ghost' && sweep,
        'before:absolute before:inset-0 before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100 motion-reduce:before:hidden',
        variant !== 'ghost' && 'relative z-0',
        '[&>span]:relative [&>span]:z-10',
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      {trailing ? <span>{trailing}</span> : null}
    </Link>
  );
}

/** Variante externe (mailto:, lien de projet, téléphone). */
export function ButtonAnchor({
  variant = 'solid',
  size = 'md',
  children,
  className,
  trailing,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        base,
        variants[variant],
        sizes[size],
        variant !== 'ghost' && 'before:bg-accent',
        'before:absolute before:inset-0 before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100 motion-reduce:before:hidden',
        variant !== 'ghost' && 'relative z-0',
        '[&>span]:relative [&>span]:z-10',
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      {trailing ? <span>{trailing}</span> : null}
    </a>
  );
}
