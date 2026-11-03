import type { CSSProperties } from 'react';
import {
  siCss,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJira,
  siLaravel,
  siMysql,
  siNodedotjs,
  siOpenapiinitiative,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPostman,
  siReact,
  siSpringboot,
  siTailwindcss,
  siTrello,
  siTypescript,
  siVercel,
  siVite,
} from 'simple-icons';
import { useLang } from '../../hooks/useLang';

type Tech = {
  name: string;
  hex: string;
  path: string;
};

const SQL_SERVER_PATH =
  'M12 3C7.6 3 4 4.3 4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6c0-1.7-3.6-3-8-3Zm0 2c3.9 0 6 .9 6 1s-2.1 1-6 1-6-.9-6-1 2.1-1 6-1Zm6 5.2c-1.4.5-3.5.8-6 .8s-4.6-.3-6-.8V11c1.4.5 3.5.8 6 .8s4.6-.3 6-.8v-.2Zm0 4V15c-1.4.5-3.5.8-6 .8s-4.6-.3-6-.8v-1c1.4.5 3.5.8 6 .8s4.6-.3 6-.8Z';

const TECHNOLOGIES: Tech[] = [
  { name: 'Laravel', hex: siLaravel.hex, path: siLaravel.path },
  { name: 'PHP', hex: siPhp.hex, path: siPhp.path },
  { name: 'React', hex: siReact.hex, path: siReact.path },
  { name: 'React Native', hex: siReact.hex, path: siReact.path },
  { name: 'TypeScript', hex: siTypescript.hex, path: siTypescript.path },
  { name: 'JavaScript', hex: siJavascript.hex, path: siJavascript.path },
  { name: 'Node.js', hex: siNodedotjs.hex, path: siNodedotjs.path },
  { name: 'Express', hex: siExpress.hex, path: siExpress.path },
  { name: 'Spring Boot', hex: siSpringboot.hex, path: siSpringboot.path },
  { name: 'Java', hex: siOpenjdk.hex, path: siOpenjdk.path },
  { name: 'MySQL', hex: siMysql.hex, path: siMysql.path },
  { name: 'PostgreSQL', hex: siPostgresql.hex, path: siPostgresql.path },
  { name: 'SQL Server', hex: 'CC2927', path: SQL_SERVER_PATH },
  { name: 'Tailwind CSS', hex: siTailwindcss.hex, path: siTailwindcss.path },
  { name: 'HTML5', hex: siHtml5.hex, path: siHtml5.path },
  { name: 'CSS3', hex: siCss.hex, path: siCss.path },
  { name: 'Docker', hex: siDocker.hex, path: siDocker.path },
  { name: 'Git', hex: siGit.hex, path: siGit.path },
  { name: 'GitHub', hex: siGithub.hex, path: siGithub.path },
  { name: 'Postman', hex: siPostman.hex, path: siPostman.path },
  { name: 'OpenAPI', hex: siOpenapiinitiative.hex, path: siOpenapiinitiative.path },
  { name: 'Vite', hex: siVite.hex, path: siVite.path },
  { name: 'Vercel', hex: siVercel.hex, path: siVercel.path },
  { name: 'Jira', hex: siJira.hex, path: siJira.path },
  { name: 'Trello', hex: siTrello.hex, path: siTrello.path },
];

function TechItem({ tech }: { tech: Tech }) {
  return (
    <li
      className="group/logo flex shrink-0 items-center gap-2.5 text-muted transition-colors duration-300 hover:text-[var(--tech)]"
      style={{ '--tech': `#${tech.hex}` } as CSSProperties}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden>
        <path d={tech.path} />
      </svg>
      <span className="whitespace-nowrap font-display text-[0.8125rem] font-semibold uppercase tracking-[0.12em]">
        {tech.name}
      </span>
    </li>
  );
}

export function LogoStrip() {
  const { t } = useLang();

  return (
    <section
      className="border-y border-line bg-white py-12 sm:py-14"
      aria-label={t({ fr: 'Technologies utilisées', en: 'Technologies used' })}
    >
      <p className="container-x mb-8 text-center font-mono text-[0.625rem] uppercase tracking-[0.24em] text-muted">
        {t({ fr: 'Technologies maîtrisées', en: 'Technologies I master' })}
      </p>

      <div className="marquee-track relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max items-center">
          <ul className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
            {TECHNOLOGIES.map((tech) => (
              <TechItem key={tech.name} tech={tech} />
            ))}
          </ul>
          <ul
            aria-hidden
            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
          >
            {TECHNOLOGIES.map((tech) => (
              <TechItem key={`${tech.name}-clone`} tech={tech} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
