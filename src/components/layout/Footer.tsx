import { Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../data/site';
import { useLang } from '../../hooks/useLang';
import { Stagger, StaggerItem } from '../ui/Reveal';
import { socialIcon, type SocialKey } from '../ui/SocialIcons';
import { Logo } from './Header';

/* Les liens réels, associés à l'icône à afficher. */
const SOCIALS: { key: SocialKey; label: string; href: string; external: boolean }[] = [
  { key: 'github', label: 'GitHub', href: site.socials[0].href, external: true },
  { key: 'linkedin', label: 'LinkedIn', href: site.socials[1].href, external: true },
  { key: 'whatsapp', label: 'WhatsApp', href: site.socials[2].href, external: true },
  { key: 'tiktok', label: 'TikTok', href: site.tiktok, external: true },
  { key: 'facebook', label: 'Facebook', href: site.facebook, external: true },
  { key: 'mail', label: 'Email', href: `mailto:${site.email}`, external: false },
];

export function Footer() {
  const { t, ui } = useLang();
  const year = new Date().getFullYear();
  const quickLinks = ui.nav.filter((l) => l.href !== '/');

  return (
    <footer
      className="relative z-[1] bg-ink text-white"
      style={{ paddingTop: 'calc(var(--cta-overlap) + 4rem)' }}
    >
      <div className="container-x pb-16 sm:pb-20">
        <Stagger gap={0.12} className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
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
              </ul>
            </div>
          </StaggerItem>

          {/* 3 — Contact */}
          <StaggerItem effect="fade">
            <div>
              <FooterTitle>{t(ui.footer.contactTitle)}</FooterTitle>
              <ul className="mt-6 space-y-4">
                <ContactRow icon={<MapPin aria-hidden className="size-4" />}>
                  {t(site.location)}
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
                    className="link-underline break-all text-white/70 transition-colors duration-300 hover:text-accent"
                  >
                    {site.email}
                  </a>
                </ContactRow>
              </ul>
            </div>
          </StaggerItem>
        </Stagger>
      </div>

      {/* Barre du bas */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-[0.75rem] text-white/40">
            © {year} {site.name}. {t(ui.footer.rights)}
          </p>
          <p className="text-[0.75rem] text-white/40">{t(ui.footer.madeWith)}</p>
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
