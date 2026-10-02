import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { cn } from '../../lib/utils';
import { Stagger, StaggerItem } from '../ui/Reveal';
import { socialIcon, type SocialKey } from '../ui/SocialIcons';
import { Logo } from './Header';

/* Les liens réels, associés à l'icône à afficher. */
const SOCIALS: { key: SocialKey; label: string; href: string; external: boolean }[] = [
  { key: 'github', label: 'GitHub', href: site.socials[0].href, external: true },
  { key: 'linkedin', label: 'LinkedIn', href: site.socials[1].href, external: true },
  { key: 'whatsapp', label: 'WhatsApp', href: site.socials[2].href, external: true },
  { key: 'mail', label: 'Email', href: `mailto:${site.email}`, external: false },
];

/** Formulaire newsletter : validation locale, aucun back-end requis. */
function Newsletter() {
  const { t, ui } = useLang();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'ok' | 'error'>('idle');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setState(valid ? 'ok' : 'error');
    if (valid) setEmail('');
  };

  return (
    <form onSubmit={onSubmit} noValidate className="mt-5">
      <label htmlFor="newsletter-email" className="sr-only">
        {t(ui.footer.newsletterPlaceholder)}
      </label>

      <div className="relative flex border-b border-white/25 focus-within:border-accent">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== 'idle') setState('idle');
          }}
          placeholder={t(ui.footer.newsletterPlaceholder)}
          aria-invalid={state === 'error'}
          aria-describedby={state !== 'idle' ? 'newsletter-status' : undefined}
          className="min-w-0 flex-1 bg-transparent py-3 pr-3 text-sm text-white placeholder:text-white/35 focus:outline-none"
        />
        <button
          type="submit"
          aria-label={t(ui.footer.newsletterSubmit)}
          className="group grid size-11 shrink-0 place-items-center text-white transition-colors duration-300 hover:text-accent"
        >
          <Send
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.8}
          />
        </button>
      </div>

      <p
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className={cn(
          'mt-3 min-h-[1.1rem] text-[0.75rem] transition-colors',
          state === 'ok' && 'text-accent',
          state === 'error' && 'text-red-400',
          state === 'idle' && 'text-white/40',
        )}
      >
        {state === 'ok'
          ? t(ui.footer.newsletterSuccess)
          : state === 'error'
            ? t(ui.footer.newsletterError)
            : t(ui.footer.newsletterText)}
      </p>
    </form>
  );
}

export function Footer() {
  const { t, ui } = useLang();
  const year = new Date().getFullYear();
  const quickLinks = ui.nav.filter((l) => l.href !== '/').slice(0, 6);

  return (
    <footer className="bg-ink text-white">
      <div className="container-x py-16 sm:py-20">
        <Stagger gap={0.12} className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* 1 — Information */}
          <StaggerItem effect="fade">
            <div>
              <Logo className="text-white" />
              <p className="mt-6 max-w-[34ch] text-[0.8125rem] leading-[1.85] text-white/50">
                {t(ui.footer.aboutText)}
              </p>
              <ul className="mt-6 flex items-center gap-2.5">
                {SOCIALS.map((social) => {
                  const Icon = socialIcon(social.key);
                  return (
                    <li key={social.key}>
                      <a
                        href={social.href}
                        {...(social.external
                          ? { target: '_blank', rel: 'noreferrer noopener' }
                          : {})}
                        aria-label={social.label}
                        className="grid size-9 place-items-center border border-white/15 text-white/60 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </StaggerItem>

          {/* 2 — Navigation */}
          <StaggerItem effect="fade">
            <div>
              <FooterTitle>{t(ui.footer.quickTitle)}</FooterTitle>
              <ul className="mt-6 space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="link-underline text-[0.8125rem] text-white/55 transition-colors duration-300 hover:text-accent"
                    >
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/blog/choisir-une-agence-de-developpement"
                    className="link-underline text-[0.8125rem] text-white/55 transition-colors duration-300 hover:text-accent"
                  >
                    {t({ fr: 'Article', en: 'Single post' })}
                  </Link>
                </li>
              </ul>
            </div>
          </StaggerItem>

          {/* 3 — Contact */}
          <StaggerItem effect="fade">
            <div>
              <FooterTitle>{t(ui.footer.contactTitle)}</FooterTitle>
              <ul className="mt-6 space-y-4">
                <ContactRow icon={<MapPin aria-hidden className="size-4" />}>
                  {t({ fr: site.location.fr, en: site.location.en })}
                </ContactRow>
                <ContactRow icon={<Phone aria-hidden className="size-4" />}>
                  <a
                    href={site.phoneHref}
                    className="link-underline transition-colors duration-300 hover:text-accent"
                  >
                    {site.phone}
                  </a>
                </ContactRow>
                <ContactRow icon={<Mail aria-hidden className="size-4" />}>
                  <a
                    href={`mailto:${site.email}`}
                    className="link-underline break-all transition-colors duration-300 hover:text-accent"
                  >
                    {site.email}
                  </a>
                </ContactRow>
              </ul>
            </div>
          </StaggerItem>

          {/* 4 — Newsletter */}
          <StaggerItem effect="fade">
            <div>
              <FooterTitle>{t(ui.footer.newsletterTitle)}</FooterTitle>
              <Newsletter />
            </div>
          </StaggerItem>
        </Stagger>
      </div>

      {/* Barre du bas */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-[0.75rem] text-white/40">
            © {year} {site.name}. {t(ui.footer.rights)}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {ui.footer.legal.map((item) => (
              <li key={item.en}>
                <Link
                  to="/faq"
                  className="text-[0.75rem] text-white/40 transition-colors duration-300 hover:text-accent"
                >
                  {t(item)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-white/85">
      {children}
    </h2>
  );
}

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[0.8125rem] text-white/55">
      <span className="mt-0.5 shrink-0 text-accent">{icon}</span>
      <span className="leading-relaxed">{children}</span>
    </li>
  );
}
