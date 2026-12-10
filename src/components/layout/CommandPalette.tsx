import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Copy,
  CornerDownLeft,
  Download,
  ExternalLink,
  FolderGit2,
  Languages,
  Link2,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { projects } from '../../data/content';
import { site } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';

/** Événement global pour ouvrir la palette depuis n'importe quel bouton. */
export const OPEN_PALETTE_EVENT = 'open-command-palette';
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
};

/** Supprime les accents pour une recherche tolérante. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/**
 * Palette de commandes façon éditeur de code : Ctrl/⌘ + K ou « / ».
 * Navigation, projets, liens sociaux, copie de l'e-mail, langue.
 */
export function CommandPalette() {
  const { t, ui, lang, setLang } = useLang();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(id);
    };
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const items = useMemo<Item[]>(() => {
    const close = () => setOpen(false);
    const go = (href: string) => () => {
      close();
      navigate(href);
    };
    const ext = (href: string) => () => {
      close();
      window.open(href, '_blank', 'noopener,noreferrer');
    };
    const gNav = t({ fr: 'Pages', en: 'Pages' });
    const gProj = t({ fr: 'Projets', en: 'Projects' });
    const gAct = t({ fr: 'Actions', en: 'Actions' });
    const gSoc = t({ fr: 'Réseaux', en: 'Socials' });

    return [
      ...ui.nav.map((link) => ({
        id: `nav-${link.href}`,
        group: gNav,
        label: t(link.label),
        hint: link.href,
        icon: <ArrowRight className="size-4" />,
        run: go(link.href),
      })),
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        group: gProj,
        label: t(p.title),
        hint: t(p.category),
        icon: <FolderGit2 className="size-4" />,
        run: go(`/projects/${p.slug}`),
      })),
      {
        id: 'copy-email',
        group: gAct,
        label: t({ fr: 'Copier mon e-mail', en: 'Copy my email' }),
        hint: site.email,
        icon: <Copy className="size-4" />,
        run: () => {
          void navigator.clipboard?.writeText(site.email);
          setToast(t({ fr: 'E-mail copié', en: 'Email copied' }));
          close();
        },
      },
      {
        id: 'cv',
        group: gAct,
        label: t({ fr: 'Télécharger mon CV', en: 'Download my CV' }),
        hint: 'PDF',
        icon: <Download className="size-4" />,
        run: () => {
          const a = document.createElement('a');
          a.href = site.cv;
          a.download = '';
          a.click();
          close();
        },
      },
      {
        id: 'lang',
        group: gAct,
        label: lang === 'fr' ? 'Switch to English' : 'Passer en français',
        hint: lang === 'fr' ? 'EN' : 'FR',
        icon: <Languages className="size-4" />,
        run: () => {
          setLang(lang === 'fr' ? 'en' : 'fr');
          close();
        },
      },
      { id: 'wa', group: gSoc, label: 'WhatsApp', hint: site.phone, icon: <ExternalLink className="size-4" />, run: ext(site.whatsapp) },
      { id: 'li', group: gSoc, label: 'LinkedIn', icon: <Link2 className="size-4" />, run: ext(site.linkedin) },
      { id: 'tt', group: gSoc, label: 'TikTok', hint: '@mansourtoure03', icon: <Link2 className="size-4" />, run: ext(site.tiktok) },
      { id: 'fb', group: gSoc, label: 'Facebook', hint: 'Mansour dev', icon: <Link2 className="size-4" />, run: ext(site.facebook) },
      { id: 'gh', group: gSoc, label: 'GitHub', hint: 'ToureMansour', icon: <Link2 className="size-4" />, run: ext(site.github) },
    ];
  }, [t, ui.nav, lang, setLang, navigate]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return items;
    return items.filter((it) => norm(`${it.label} ${it.hint ?? ''} ${it.group}`).includes(q));
  }, [items, query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const onInputKey = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  let lastGroup = '';

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[300] flex items-start justify-center bg-ink/70 px-4 pt-[12vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
            data-lenis-prevent
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t({ fr: 'Palette de commandes', en: 'Command palette' })}
              className="w-full max-w-xl overflow-hidden border border-white/10 bg-charcoal text-white shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8)]"
              initial={{ y: -16, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -10, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-5">
                <Search aria-hidden className="size-4 text-white/40" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder={t({ fr: 'Rechercher une page, un projet, une action…', en: 'Search a page, project, action…' })}
                  className="h-14 flex-1 bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                  role="combobox"
                  aria-expanded
                  aria-controls="palette-list"
                  aria-activedescendant={filtered[active] ? `palette-${filtered[active].id}` : undefined}
                />
                <kbd className="border border-white/15 px-1.5 py-0.5 font-mono text-[0.625rem] text-white/45">ESC</kbd>
              </div>

              <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[52vh] overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <li className="px-5 py-8 text-center text-sm text-white/45">
                    {t({ fr: 'Aucun résultat', en: 'No results' })}
                  </li>
                ) : null}
                {filtered.map((it, i) => {
                  const header = it.group !== lastGroup ? it.group : null;
                  lastGroup = it.group;
                  return (
                    <li key={it.id} role="presentation">
                      {header ? (
                        <p className="px-5 pb-1.5 pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.24em] text-white/35">
                          {header}
                        </p>
                      ) : null}
                      <button
                        id={`palette-${it.id}`}
                        type="button"
                        role="option"
                        aria-selected={i === active}
                        data-index={i}
                        onMouseMove={() => setActive(i)}
                        onClick={it.run}
                        className={cn(
                          'flex w-full items-center gap-3 px-5 py-2.5 text-left text-sm transition-colors',
                          i === active ? 'bg-accent text-white' : 'text-white/80',
                        )}
                      >
                        <span className={cn(i === active ? 'text-white' : 'text-white/40')}>{it.icon}</span>
                        <span className="flex-1 truncate">{it.label}</span>
                        {it.hint ? (
                          <span
                            className={cn(
                              'hidden truncate font-mono text-[0.625rem] sm:block',
                              i === active ? 'text-white/75' : 'text-white/35',
                            )}
                          >
                            {it.hint}
                          </span>
                        ) : null}
                        {i === active ? <CornerDownLeft aria-hidden className="size-3.5 text-white/75" /> : null}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-4 border-t border-white/10 px-5 py-2.5 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-white/35">
                <span>↑↓ {t({ fr: 'naviguer', en: 'navigate' })}</span>
                <span>↵ {t({ fr: 'ouvrir', en: 'open' })}</span>
                <span className="ml-auto">Ctrl K</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {toast ? (
          <motion.div
            role="status"
            className="fixed bottom-8 left-1/2 z-[310] -translate-x-1/2 bg-accent px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white shadow-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
