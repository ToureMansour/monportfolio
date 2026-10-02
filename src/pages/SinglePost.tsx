import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, User } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import NotFound from './NotFound';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { RevealImage } from '../components/ui/RevealImage';
import { getPost, posts } from '../data/blog';
import { useLang } from '../hooks/useLang';
import { EASE, viewportOnce } from '../lib/animations';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export default function SinglePost() {
  const { slug } = useParams<{ slug: string }>();
  const { t, ui } = useLang();
  const post = slug ? getPost(slug) : undefined;

  if (!post) return <NotFound />;

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.post.title)}
        text={t(ui.banner.post.text)}
        image={ui.banner.post.image}
      />

      {/* 2 — Image principale + titre + métadonnées */}
      <section className="section-y bg-white">
        <div className="container-x">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2.5 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-accent"
          >
            <ArrowLeft
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.8}
            />
            {t({ fr: 'Retour au blog', en: 'Back to blog' })}
          </Link>

          <div className="mt-9 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
            <motion.div
              className="group"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.95, ease: EASE }}
            >
              <RevealImage
                src={post.image}
                alt={`${t(post.title)} — illustration principale`}
                wrapperClassName="aspect-[16/11] w-full"
                className="grayscale transition-[filter] duration-700 group-hover:grayscale-0"
                priority
              />
            </motion.div>

            <div>
              <p className="eyebrow mb-5">{t(post.category)}</p>

              <div className="overflow-hidden">
                <motion.h1
                  className="font-display text-[clamp(1.5rem,1rem+2.4vw,2.5rem)] font-bold uppercase leading-[1.1] tracking-[-0.02em] text-ink"
                  initial={{ y: '110%' }}
                  whileInView={{ y: '0%' }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.95, ease: EASE, delay: 0.08 }}
                >
                  {t(post.title)}
                </motion.h1>
              </div>

              <p className="mt-6 text-[0.9375rem] leading-[1.85] text-muted">
                {t(post.excerpt)}
              </p>

              <dl className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-7">
                <Meta icon={<CalendarDays aria-hidden className="size-4" />}>
                  {t(post.date)}
                </Meta>
                <Meta icon={<User aria-hidden className="size-4" />}>
                  {post.author}
                </Meta>
                <Meta icon={<Clock aria-hidden className="size-4" />}>
                  {t(post.readingTime)}
                </Meta>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Corps de l'article */}
      <article className="section-y bg-white pt-0">
        <div className="container-x">
          <div className="mx-auto max-w-[68ch]">
            {post.body.map((block, i) => {
              const delay = 0.05;

              switch (block.type) {
                case 'h2':
                  return (
                    <motion.h2
                      key={i}
                      className="mt-14 font-display text-xl font-bold uppercase leading-snug tracking-[0.01em] text-ink first:mt-0 sm:text-2xl"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.7, ease: EASE, delay }}
                    >
                      {t(block.text)}
                    </motion.h2>
                  );

                case 'p':
                  return (
                    <motion.p
                      key={i}
                      className="mt-6 text-[1rem] leading-[1.9] text-graphite"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.75, ease: EASE, delay }}
                    >
                      {t(block.text)}
                    </motion.p>
                  );

                case 'quote':
                  return (
                    <motion.blockquote
                      key={i}
                      className="my-10 border-l-2 border-accent bg-sand p-7 sm:p-9"
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.8, ease: EASE, delay }}
                    >
                      <p className="font-display text-lg font-medium leading-[1.5] tracking-[-0.01em] text-ink sm:text-xl">
                        {t(block.text)}
                      </p>
                      {block.cite ? (
                        <footer className="mt-4 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                          {t(block.cite)}
                        </footer>
                      ) : null}
                    </motion.blockquote>
                  );

                case 'list':
                  return (
                    <motion.ul
                      key={i}
                      className="mt-6 space-y-3"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.75, ease: EASE, delay }}
                    >
                      {block.items.map((item) => (
                        <li key={item.en} className="flex items-start gap-3 text-[0.9375rem] leading-[1.85] text-graphite">
                          <span aria-hidden className="mt-[0.7rem] size-1.5 shrink-0 bg-accent" />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </motion.ul>
                  );

                case 'image':
                  return (
                    <motion.figure
                      key={i}
                      className="my-10"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ duration: 0.85, ease: EASE, delay }}
                    >
                      <RevealImage
                        src={block.src}
                        alt={t(block.alt)}
                        wrapperClassName="aspect-[16/10] w-full"
                      />
                      {block.caption ? (
                        <figcaption className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                          {t(block.caption)}
                        </figcaption>
                      ) : null}
                    </motion.figure>
                  );

                default:
                  return null;
              }
            })}
          </div>
        </div>
      </article>

      {/* Articles liés */}
      <section className="section-y bg-sand">
        <div className="container-x">
          <h2 className="font-display text-lg font-bold uppercase tracking-[0.01em] text-ink">
            {t({ fr: 'À lire aussi', en: 'Read next' })}
          </h2>

          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {others.map((other) => (
              <motion.article
                key={other.slug}
                className="group flex flex-col border border-line bg-white transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-accent"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <div className="aspect-[16/10] overflow-hidden bg-charcoal">
                  <img
                    src={other.image}
                    alt={`${t(other.title)} — illustration`}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover grayscale transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:grayscale-0"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                    {t(other.date)}
                  </p>
                  <h3 className="mt-3 font-display text-[0.9375rem] font-bold uppercase leading-snug text-ink">
                    <Link to={`/blog/${other.slug}`} className="transition-colors duration-300 hover:text-accent">
                      {t(other.title)}
                    </Link>
                  </h3>
                  <Link
                    to={`/blog/${other.slug}`}
                    className="mt-auto inline-flex items-center gap-2 pt-5 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:text-accent"
                  >
                    {t({ fr: 'Lire la suite', en: 'Read more' })}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <LogoStrip />
    </>
  );
}

function Meta({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="shrink-0 text-accent">{icon}</span>
      <span className="text-[0.8125rem] text-muted">{children}</span>
    </div>
  );
}
