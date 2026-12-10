import { motion } from 'motion/react';
import { ArrowUpRight, Linkedin, Music2 } from 'lucide-react';
import { LogoStrip } from '../components/layout/LogoStrip';
import { PageBanner } from '../components/layout/PageBanner';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FacebookIcon } from '../components/ui/SocialIcons';
import { featuredContent } from '../data/content';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { EASE, viewportOnce } from '../lib/animations';

export default function Blog() {
  const { t, ui } = useLang();

  const channels = [
    {
      name: 'LinkedIn',
      tag: t({ fr: 'Réseau professionnel', en: 'Professional network' }),
      text: t({
        fr: 'Coulisses de projets, retours d’expérience, choix techniques et veille sur le développement web et l’IA.',
        en: 'Project behind-the-scenes, field feedback, technical choices and watch on web development and AI.',
      }),
      handle: 'Mansourou Touré Souleymane',
      href: site.linkedin,
      icon: Linkedin,
    },
    {
      name: 'TikTok',
      tag: t({ fr: 'Formats courts', en: 'Short formats' }),
      text: t({
        fr: 'Démonstrations rapides, astuces de code et aperçus des projets en cours, en vidéo.',
        en: 'Quick demos, coding tips and previews of current projects, on video.',
      }),
      handle: '@mansourtoure03',
      href: site.tiktok,
      icon: Music2,
    },
    {
      name: 'Facebook',
      tag: t({ fr: 'Communauté', en: 'Community' }),
      text: t({
        fr: 'Les vidéos et astuces en version Reels, et les échanges avec la communauté des développeurs.',
        en: 'Videos and tips as Reels, plus conversations with the developer community.',
      }),
      handle: 'Mansour dev',
      href: site.facebook,
      icon: FacebookIcon,
    },
  ];

  return (
    <>
      <PageBanner
        title={t(ui.banner.blog.title)}
        text={t(ui.banner.blog.text)}
      />

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow={t({ fr: 'Mes contenus', en: 'My content' })}
            titleLines={[
              t({ fr: 'Suivez', en: 'Follow' }),
              t({ fr: 'le terrain', en: 'the work' }),
            ]}
            titleClassName="title-lg text-ink"
            text={t({
              fr: 'Je partage ce que je construis, les problèmes rencontrés et les solutions trouvées. Choisissez le canal qui vous convient.',
              en: 'I share what I build, the problems I run into and the solutions I find. Pick the channel that suits you.',
            })}
            className="mb-14"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {channels.map((channel, i) => {
              const Icon = channel.icon;
              const content = (
                <>
                  <span className="flex size-12 items-center justify-center border border-white/15 text-accent transition-colors duration-300 group-hover/card:border-accent group-hover/card:bg-accent group-hover/card:text-white">
                    <Icon aria-hidden className="size-5" strokeWidth={1.7} />
                  </span>

                  <p className="mt-8 font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-white/40">
                    {channel.tag}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-black uppercase tracking-[-0.02em] text-white">
                    {channel.name}
                  </h2>
                  <p className="mt-4 text-[0.8125rem] leading-[1.8] text-white/65">
                    {channel.text}
                  </p>

                  <span className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-white/45">
                      {channel.handle}
                    </span>
                    {channel.href ? (
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    ) : null}
                  </span>
                </>
              );

              return (
                <motion.div
                  key={channel.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.65, ease: EASE, delay: i * 0.08 }}
                >
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group/card flex h-full flex-col bg-ink p-7 text-white transition-colors duration-300 hover:bg-charcoal sm:p-8"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group/card flex h-full flex-col bg-ink p-7 text-white sm:p-8">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {channels.map((channel) => {
            const posts = featuredContent.filter((post) => post.platform === channel.name);
            if (!posts.length) return null;

            return (
              <section key={channel.name} className="mt-16 border-t border-line pt-8 first:mt-14">
                <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-accent">
                      {t({ fr: 'Publications', en: 'Posts' })}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-black uppercase tracking-[-0.02em] text-ink">
                      {channel.name}
                    </h2>
                  </div>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-graphite transition-colors hover:text-accent"
                  >
                    {t({ fr: 'Voir le profil', en: 'View profile' })}
                    <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.8} />
                  </a>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  {posts.map((post, index) => (
                    <motion.a
                      key={post.href}
                      href={post.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.6, ease: EASE, delay: index * 0.07 }}
                      className="group/post flex min-h-36 overflow-hidden border border-line bg-white transition-colors duration-300 hover:border-ink"
                    >
                      <div className="w-2/5 shrink-0 overflow-hidden bg-paper sm:w-36">
                        <img
                          src={post.image}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover/post:scale-105"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                        <h3 className="font-display text-sm font-bold uppercase leading-snug text-ink">
                          {t(post.title)}
                        </h3>
                        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-graphite">
                          {t({ fr: 'Lire la publication', en: 'Read post' })}
                          <ArrowUpRight
                            aria-hidden
                            className="size-3.5 text-accent transition-transform duration-300 group-hover/post:translate-x-0.5 group-hover/post:-translate-y-0.5"
                            strokeWidth={1.8}
                          />
                        </span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
