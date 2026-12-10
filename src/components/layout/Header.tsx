import { AnimatePresence, motion } from 'motion/react';
import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { useScrolled } from '../../hooks/useUi';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { openCommandPalette } from './CommandPalette';

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link
      to="/"
      aria-label={`${site.name} — accueil`}
      className={cn('group/logo flex items-center gap-3', className)}
    >
      <img
        src={site.logo}
        alt=""
        aria-hidden
        className={cn(
          'shrink-0 object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/logo:rotate-[-8deg]',
          compact ? 'size-9' : 'size-11',
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-bold uppercase tracking-[0.02em]',
            compact ? 'text-sm' : 'text-[0.9375rem]',
          )}
        >
          Mansour
        </span>
        <span className="mt-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.3em] text-current opacity-60">
          Touré
        </span>
      </span>
    </Link>
  );
}

type Props = {
  /** `overlay` = transparent au-dessus d'un hero, `solid` = fond sombre. */
  tone?: 'overlay' | 'solid';
};

export function Header({ tone = 'overlay' }: Props) {
  const { t, ui, lang, setLang } = useLang();
  const location = useLocation();
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState(false);

  const links = ui.nav;

  // Referme le menu à chaque navigation
  useEffect(() => setOpen(false), [location.pathname]);

  // Verrouille le scroll quand le menu plein écran est ouvert
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Échap referme le menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sticky = scrolled || tone === 'solid';
  const isHome = location.pathname === '/';

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-5 focus:py-3 focus:font-display focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
      >
        {t({ fr: 'Aller au contenu', en: 'Skip to content' })}
      </a>

      <motion.header
        className={cn(
          'fixed inset-x-0 top-0 z-[100] transition-[background-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          sticky
            ? 'bg-ink/95 py-3 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.65)] backdrop-blur-md'
            : 'bg-transparent py-5',
        )}
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo
            compact={scrolled}
            className={cn(
              'transition-colors duration-500',
              sticky || isHome ? 'text-white' : 'text-ink',
            )}
          />

          {/* Navigation desktop */}
          <nav
            aria-label={t({ fr: 'Navigation principale', en: 'Main navigation' })}
            className="hidden items-center gap-7 xl:flex"
          >
            {links.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'link-underline font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300',
                    sticky || isHome
                      ? isActive
                        ? 'text-accent'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'text-accent'
                        : 'text-ink/70 hover:text-ink',
                  )
                }
              >
                {t(link.label)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Recherche rapide (Ctrl + K) */}
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label={t({ fr: 'Rechercher (Ctrl + K)', en: 'Search (Ctrl + K)' })}
              className={cn(
                'group/k flex h-11 items-center gap-2.5 border px-3 transition-colors duration-300 hover:border-accent hover:text-accent',
                sticky || isHome ? 'border-white/20 text-white/75' : 'border-ink/20 text-ink/70',
              )}
            >
              <Search aria-hidden className="size-4" strokeWidth={1.8} />
              <kbd className="hidden font-mono text-[0.5625rem] uppercase tracking-[0.18em] lg:inline">Ctrl K</kbd>
            </button>

            {/* Bascule de langue */}
            <div
              className="hidden items-center overflow-hidden border sm:flex"
              style={{
                borderColor: sticky || isHome ? 'rgba(255,255,255,0.22)' : 'rgba(26,26,26,0.18)',
              }}
              role="group"
              aria-label={t(ui.langLabel)}
            >
              {(['fr', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={cn(
                    'relative px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.18em] transition-colors duration-300',
                    lang === code
                      ? 'bg-accent text-white'
                      : sticky || isHome
                        ? 'text-white/60 hover:text-white'
                        : 'text-ink/50 hover:text-ink',
                  )}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Hamburger -> croix */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t(ui.menuClose) : t(ui.menuOpen)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-[130] grid size-11 place-items-center border transition-colors duration-300 xl:hidden"
              style={{
                borderColor: sticky || isHome ? 'rgba(255,255,255,0.22)' : 'rgba(26,26,26,0.18)',
                color: sticky || isHome ? '#fff' : '#1a1a1a',
              }}
            >
              <span className="relative block h-3.5 w-5">
                <motion.span
                  className="absolute left-0 block h-[1.5px] w-full bg-current"
                  animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 top-1/2 block h-[1.5px] w-full -translate-y-1/2 bg-current"
                  animate={open ? { opacity: 0, x: -12 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 block h-[1.5px] w-full bg-current"
                  animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[120] flex flex-col bg-ink xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav
              aria-label={t({ fr: 'Navigation mobile', en: 'Mobile navigation' })}
              className="container-x flex flex-1 flex-col justify-center gap-1 py-24"
            >
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.08 + i * 0.055 }}
                >
                  <NavLink
                    to={link.href}
                    end={link.href === '/'}
                    className={({ isActive }) =>
                      cn(
                        'flex items-baseline gap-5 border-b border-white/10 py-4 font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-300 sm:text-3xl',
                        isActive ? 'text-accent' : 'text-white hover:text-accent',
                      )
                    }
                  >
                    <span className="font-mono text-[0.625rem] tracking-[0.2em] text-white/35">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {t(link.label)}
                  </NavLink>
                </motion.div>
              ))}

              <motion.div
                className="mt-10 flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.5 }}
              >
                <div className="flex border border-white/20" role="group" aria-label={t(ui.langLabel)}>
                  {(['fr', 'en'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={lang === code}
                      className={cn(
                        'px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.18em] transition-colors duration-300',
                        lang === code ? 'bg-accent text-white' : 'text-white/55 hover:text-white',
                      )}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <a
                  href={`mailto:${site.email}`}
                  className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/45 transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
