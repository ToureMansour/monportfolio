import { motion } from 'motion/react';
import { Code2, Layers, Search } from 'lucide-react';
import { procedure } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { EASE, stagger, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';

const STEP_ICONS = { search: Search, layers: Layers, code: Code2 } as const;

type Props = {
  className?: string;
  eyebrow?: string;
  titleLines?: string[];
  text?: string;
};

/**
 * « Our Work Procedure » : 3 étapes en colonnes avec icône.
 * La carte du milieu est sur fond noir, en légère surélévation.
 */
export function WorkProcedure({
  className,
  eyebrow,
  titleLines,
  text,
}: Props) {
  const { t } = useLang();

  return (
    <section className={cn('section-y bg-sand', className)}>
      <div className="container-x">
        <SectionHeading
          eyebrow={eyebrow}
          titleLines={titleLines ?? [t({ fr: 'Notre méthode', en: 'Our work procedure' })]}
          text={text}
          className="mb-14 lg:mb-16"
        />

        <motion.ul
          className="grid gap-6 md:grid-cols-3 md:gap-7"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {procedure.map((step, i) => {
            const Icon = STEP_ICONS[step.icon];
            const featured = i === 1;

            return (
              <motion.li
                key={step.step}
                variants={{
                  hidden: { opacity: 0, y: 34 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
                }}
                className={cn(
                  'group relative isolate flex flex-col p-8 transition-[transform,background-color,box-shadow] duration-500 sm:p-10',
                  'md:-translate-y-0',
                  featured
                    ? 'bg-ink text-white shadow-[0_28px_60px_-34px_rgba(26,26,26,0.6)] md:-translate-y-6 md:scale-[1.03]'
                    : 'border border-line bg-white hover:-translate-y-2 hover:shadow-[0_24px_50px_-32px_rgba(26,26,26,0.45)]',
                )}
              >
                {/* Pulsation douce sur l'étape mise en avant */}
                {featured ? (
                  <motion.span
                    aria-hidden
                    className="absolute -inset-px -z-10 border border-accent/40"
                    animate={{ opacity: [0.25, 0.7, 0.25] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                ) : null}

                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'grid size-14 place-items-center border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[8deg] group-hover:border-accent group-hover:bg-accent group-hover:text-white',
                      featured
                        ? 'border-white/20 text-accent'
                        : 'border-line text-ink group-hover:text-white',
                    )}
                  >
                    <Icon aria-hidden className="size-6" strokeWidth={1.5} />
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[0.625rem] tracking-[0.22em]',
                      featured ? 'text-white/35' : 'text-muted',
                    )}
                  >
                    {step.step}
                  </span>
                </div>

                <h3
                  className={cn(
                    'mt-8 font-display text-lg font-bold uppercase leading-snug',
                    featured ? 'text-white' : 'text-ink',
                  )}
                >
                  {t(step.title)}
                </h3>

                <p
                  className={cn(
                    'mt-4 text-[0.8125rem] leading-[1.85]',
                    featured ? 'text-white/55' : 'text-muted',
                  )}
                >
                  {t(step.text)}
                </p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
