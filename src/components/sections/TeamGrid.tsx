import { motion } from 'motion/react';
import { Linkedin, Twitter, Github } from 'lucide-react';
import { team } from '../../data/content';
import { useLang } from '../../hooks/useLang';
import { EASE, stagger, viewportOnce } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';

const ICONS = { linkedin: Linkedin, twitter: Twitter, github: Github } as const;

type Props = {
  className?: string;
  eyebrow?: string;
  titleLines?: string[];
  text?: string;
};

/**
 * « We work with team » : grille 3 × 2 de membres.
 * Au survol : léger zoom de la photo, barre noire sous le nom qui
 * passe en couleur d'accent, icônes sociales en slide-up.
 */
export function TeamGrid({
  className,
  eyebrow,
  titleLines,
  text,
}: Props) {
  const { t } = useLang();

  return (
    <section className={cn('section-y bg-white', className)}>
      <div className="container-x">
        <SectionHeading
          eyebrow={eyebrow}
          titleLines={titleLines ?? [t({ fr: 'Nous travaillons en équipe', en: 'We work with team' })]}
          text={text}
          className="mb-14"
        />

        <motion.ul
          className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {team.map((member) => (
            <motion.li
              key={member.name}
              variants={{
                hidden: { opacity: 0, y: 34 },
                show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
              }}
              className="group relative"
            >
              <div className="relative overflow-hidden bg-charcoal">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover grayscale transition-[transform,filter] duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:grayscale-0"
                  />
                </div>

                {/* Voile + icônes sociales en slide-up */}
                <div
                  aria-hidden
                  className="absolute inset-0 flex items-end justify-center bg-ink/70 p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                >
                  <ul className="flex translate-y-4 gap-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                    {member.socials.map((social) => {
                      const Icon = ICONS[social.label.toLowerCase() as keyof typeof ICONS];
                      if (!Icon) return null;
                      return (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${member.name} — ${social.label}`}
                            className="grid size-9 place-items-center border border-white/25 text-white/80 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
                          >
                            <Icon aria-hidden className="size-4" strokeWidth={1.7} />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Barre noire du nom -> couleur d'accent au survol */}
              <div className="mt-0 bg-ink px-5 py-4 transition-colors duration-500 group-hover:bg-accent">
                <h3 className="font-display text-[0.9375rem] font-bold uppercase tracking-[0.02em] text-white">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-white/55">
                  {t(member.role)}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
