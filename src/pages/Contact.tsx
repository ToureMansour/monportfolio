import { useState, type FormEvent } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { SectionHeading } from '../components/ui/SectionHeading';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';

const fieldClassName =
  'w-full border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors duration-300 focus:border-accent focus:outline-none';

export default function Contact() {
  const { t, ui } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const buildMessage = () =>
    [
      `${t({ fr: 'Nom', en: 'Name' })} : ${name}`,
      `${t({ fr: 'Email', en: 'Email' })} : ${email}`,
      `${t({ fr: 'Sujet', en: 'Subject' })} : ${subject}`,
      '',
      message,
    ].join('\n');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(buildMessage());
    window.open(`${site.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    subject || t({ fr: 'Demande depuis le portfolio', en: 'Enquiry from the portfolio' }),
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <>
      <PageBanner
        title={t(ui.banner.contact.title)}
        text={t(ui.banner.contact.text)}
        image={ui.banner.contact.image}
      />

      <section className="section-y bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Coordonnées */}
            <div>
              <SectionHeading
                eyebrow={t({ fr: 'Parlons de votre projet', en: 'Let us talk' })}
                titleLines={[
                  t({ fr: 'Restons en', en: 'Let us stay' }),
                  t({ fr: 'contact', en: 'in touch' }),
                ]}
                titleClassName="title-lg text-ink"
                text={t({
                  fr: 'Le plus rapide, c’est WhatsApp. Vous pouvez aussi m’écrire par e-mail ou m’appeler : je réponds généralement sous 24 h.',
                  en: 'WhatsApp is fastest. You can also email or call me: I usually reply within 24 hours.',
                })}
              />

              <ul className="mt-10 space-y-4">
                <li>
                  <a
                    href={`${site.whatsapp}?text=${encodeURIComponent(
                      t({
                        fr: 'Bonjour Mansour, je souhaite discuter d’un projet.',
                        en: 'Hello Mansour, I would like to discuss a project.',
                      }),
                    )}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-4 border border-line p-4 transition-colors duration-300 hover:border-accent"
                  >
                    <span className="grid size-11 shrink-0 place-items-center bg-accent text-white">
                      <MessageCircle aria-hidden className="size-5" strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                        WhatsApp
                      </span>
                      <span className="mt-1 block text-[0.9375rem] font-medium text-ink transition-colors duration-300 group-hover:text-accent">
                        {site.phone}
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-center gap-4 border border-line p-4 transition-colors duration-300 hover:border-accent"
                  >
                    <span className="grid size-11 shrink-0 place-items-center border border-line text-accent">
                      <Mail aria-hidden className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                        Email
                      </span>
                      <span className="mt-1 block truncate text-[0.9375rem] font-medium text-ink transition-colors duration-300 group-hover:text-accent">
                        {site.email}
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href={site.phoneHref}
                    className="group flex items-center gap-4 border border-line p-4 transition-colors duration-300 hover:border-accent"
                  >
                    <span className="grid size-11 shrink-0 place-items-center border border-line text-accent">
                      <Phone aria-hidden className="size-5" strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                        {t({ fr: 'Téléphone', en: 'Phone' })}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] font-medium text-ink transition-colors duration-300 group-hover:text-accent">
                        {site.phone}
                      </span>
                    </span>
                  </a>
                </li>

                <li className="flex items-center gap-4 border border-line p-4">
                  <span className="grid size-11 shrink-0 place-items-center border border-line text-accent">
                    <MapPin aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                      {t({ fr: 'Localisation', en: 'Location' })}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] font-medium text-ink">
                      {t(site.location)}
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            {/* Formulaire */}
            <div className="border border-line bg-sand p-6 sm:p-9">
              <h2 className="font-display text-xl font-bold uppercase tracking-[0.01em] text-ink">
                {t({ fr: 'Envoyer un message', en: 'Send a message' })}
              </h2>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
                {t({
                  fr: 'Remplissez le formulaire : votre message s’ouvrira dans WhatsApp, prêt à être envoyé.',
                  en: 'Fill in the form: your message will open in WhatsApp, ready to send.',
                })}
              </p>

              <form onSubmit={onSubmit} className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                      {t({ fr: 'Nom', en: 'Name' })}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t({ fr: 'Votre nom', en: 'Your name' })}
                      className={fieldClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t({ fr: 'vous@exemple.com', en: 'you@example.com' })}
                      className={fieldClassName}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                    {t({ fr: 'Sujet', en: 'Subject' })}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t({ fr: 'Site vitrine, application, maintenance…', en: 'Showcase site, app, maintenance…' })}
                    className={fieldClassName}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                    {t({ fr: 'Message', en: 'Message' })}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t({
                      fr: 'Décrivez votre besoin, votre budget et votre délai.',
                      en: 'Describe your need, budget and timeline.',
                    })}
                    className={`${fieldClassName} resize-y`}
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="group/send relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-ink px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:text-white hover:before:scale-x-100"
                  >
                    <span className="relative z-10">
                      {t({ fr: 'Envoyer via WhatsApp', en: 'Send via WhatsApp' })}
                    </span>
                    <Send
                      aria-hidden
                      className="relative z-10 size-4 transition-transform duration-300 group-hover/send:translate-x-0.5 group-hover/send:-translate-y-0.5"
                      strokeWidth={1.8}
                    />
                  </button>

                  <a
                    href={mailtoHref}
                    className="text-center text-sm text-muted underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent"
                  >
                    {t({ fr: 'Ou envoyer par e-mail', en: 'Or send by email' })}
                  </a>
                </div>

                {sent ? (
                  <p role="status" aria-live="polite" className="text-[0.8125rem] text-accent">
                    {t({
                      fr: 'WhatsApp s’est ouvert avec votre message. Il ne reste plus qu’à l’envoyer.',
                      en: 'WhatsApp opened with your message. All you have to do is send it.',
                    })}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
