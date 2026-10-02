import { useLang } from '../../hooks/useLang';

/**
 * Logos de technologies en niveaux de gris, monochrome.
 * Ils passent en couleur au survol via un filtre ; sur mobile
 * la ligne défile en boucle (marquee CSS, pause au survol).
 */
const LOGOS: { name: string; path: string }[] = [
  {
    name: 'Laravel',
    path: 'M12 2 3 6.5v9L12 20l9-4.5v-9L12 2Zm0 2.3 6.6 3.3L12 11 5.4 7.6 12 4.3ZM5 9.2l6 3v6.6l-6-3V9.2Zm8 9.6v-6.6l6-3v6.6l-6 3Z',
  },
  {
    name: 'React',
    path: 'M12 10.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Zm0-6.3c3.4 0 6.6.4 9 1.2 2.8 1 3.9 2.7 3.9 5s-1.1 4-3.9 5c-2.4.8-5.6 1.2-9 1.2s-6.6-.4-9-1.2C1.2 14 .1 12.3.1 10s1.1-4 3.9-5c2.4-.8 5.6-1.2 9-1.2Zm0 1.7c-3.3 0-6.4.4-8.6 1.1-2.2.8-2.7 1.8-2.7 2.4s.5 1.6 2.7 2.4c2.2.7 5.3 1.1 8.6 1.1s6.4-.4 8.6-1.1c2.2-.8 2.7-1.8 2.7-2.4S20.7 8 18.5 7.2C16.3 6.5 13.2 6.1 12 6.1Z',
  },
  {
    name: 'Node.js',
    path: 'M12 1.5 3 6.3v11.4l9 4.8 9-4.8V6.3l-9-4.8Zm0 1.8 7.3 3.9-1.8 1v10.5l-1.8 1V11l-7.4 4-1.8 1V5.4L12 3.3Zm-.9 6.4v6.5l-1.5.8V9.7h1.5Zm3 0v4.4l-1.2.6V9.7h1.2Z',
  },
  {
    name: 'TypeScript',
    path: 'M3 3h18v18H3V3Zm9.4 5.2v1.5h1.9v8.1h1.7V9.7h1.9V8.2h-5.5Zm-4 4.1a2.6 2.6 0 0 0-1.2 1.5 2.2 2.2 0 0 0 .1 1.5 2.3 2.3 0 0 0 1.1 1.2 7.7 7.7 0 0 0 1.5.4 4.7 4.7 0 0 1 1 .2.6.6 0 0 1 .1.9.7.7 0 0 1-.6.2 6.5 6.5 0 0 1-1.3.2 8.4 8.4 0 0 1-1.4-.2 6.6 6.6 0 0 1-1.3-.5l-.5.8a6.8 6.8 0 0 0 1.6.6 8.6 8.6 0 0 0 1.6.1 6.4 6.4 0 0 0 1.8-.3 1.9 1.9 0 0 0 1.1-1.2 2.2 2.2 0 0 0-.1-1.4 2.3 2.3 0 0 0-1.1-1.2 7.7 7.7 0 0 0-1.5-.4 4.7 4.7 0 0 1-1-.2.6.6 0 0 1-.1-.9.7.7 0 0 1 .6-.2 6.5 6.5 0 0 1 1.3-.2 8.4 8.4 0 0 1 1.4.2 6.6 6.6 0 0 1 1.3.5l.5-.8a6.8 6.8 0 0 0-1.6-.6 8.6 8.6 0 0 0-1.6-.1 6.4 6.4 0 0 0-1.8.3Z',
  },
  {
    name: 'MySQL',
    path: 'M12 2c-3 0-5 1.1-5 2.6 0 .9.7 1.7 1.9 2.3l-1.4 1.2C4.3 7.7 2 9.4 2 11.5c0 1.7 1.3 3.2 3.4 4.1l.9 1.5C5 17.7 3.6 18.6 3.6 20c0 1.2 1.2 2 3 2 2.6 0 4.6-1.4 4.6-3 0-.7-.3-1.3-.8-1.9.6-.3 1.1-.7 1.5-1.2h.3c2.5 0 4.7-1.2 5.6-2.9h-1.9a4 4 0 0 1-3 1.2 3.9 3.9 0 0 1-1.7-.4 2.5 2.5 0 0 1-1-1.2c0-.5.3-1 .7-1.3l2.4-1.4a2 2 0 0 0 1-1.6c0-1.5-2-2.6-5-2.6Z',
  },
  {
    name: 'Tailwind CSS',
    path: 'M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.8 1.4C13.3 11.4 14.6 12 16.5 12c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.8-1.4C15.2 6.6 13.9 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.8 1.4C8.3 17.4 9.6 18 11.5 18c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.8-1.4C10.2 12.6 8.9 12 7 12Z',
  },
];

function LogoMark({ path, name }: { path: string; name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden>
      <path d={path} />
    </svg>
  );
}

export function LogoStrip() {
  const { t } = useLang();
  const doubled = [...LOGOS, ...LOGOS];

  return (
    <section
      className="border-y border-line bg-white py-12 sm:py-14"
      aria-label={t({ fr: 'Technologies utilisées', en: 'Technologies used' })}
    >
      <p className="container-x mb-8 text-center font-mono text-[0.625rem] uppercase tracking-[0.24em] text-muted">
        {t({ fr: 'Technologies maîtrisées', en: 'Technologies I master' })}
      </p>

      <div className="marquee-track relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
          {doubled.map((logo, i) => (
            <div
              key={logo.name + i}
              className="group/logo flex shrink-0 items-center gap-2.5 text-muted grayscale transition-all duration-500 hover:text-accent hover:grayscale-0"
              aria-hidden={i >= LOGOS.length}
            >
              <LogoMark path={logo.path} name={logo.name} />
              <span className="font-display text-[0.8125rem] font-semibold uppercase tracking-[0.12em] whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
