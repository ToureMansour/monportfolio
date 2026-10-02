import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageBanner } from '../components/layout/PageBanner';
import { LogoStrip } from '../components/layout/LogoStrip';
import { SectionHeading } from '../components/ui/SectionHeading';
import { posts } from '../data/blog';
import { useLang } from '../hooks/useLang';
import { EASE, viewportOnce } from '../lib/animations';
import { cn } from '../lib/utils';

const PAGE_SIZE = 6;

export default function Blog() {
  const { t, ui } = useLang();
  const [limit, setLimit] = useState(PAGE_SIZE);

  const shown = useMemo(() => posts.slice(0, limit), [limit]);
  const hasMore = limit < posts.length;

  return (
    <>
      {/* 1 — Bannière */}
      <PageBanner
        title={t(ui.banner.blog.title)}
        text={t(ui.banner.blog.text)}
        image={ui.banner.blog.image}
      />

      {/* 2 — Grille 3 colonnes + Load more */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow={t({ fr: 'Notes techniques', en: 'Technical notes' })}
            titleLines={[
              t({ fr: 'Blog &', en: 'Blog &' }),
              t({ fr: 'articles', en: 'articles' }),
            ]}
            titleClassName="title-lg text-ink"
            text={t({
              fr: 'Retours d’expérience, décisions d’architecture et conseils de développement. Des articles écrits pour être utiles le lendemain matin.',
              en: 'Field feedback, architecture decisions and development advice. Articles written to be useful the next morning.',
            })}
            className="mb-14"
          />

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((post, i) => (
              <motion.article
                key={post.slug}
                className="group flex flex-col border border-line bg-white transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_30px_60px_-40px_rgba(26,26,26,0.5)]"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.1 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                  <img
                    src={post.image}
                    alt={`${t(post.title)} — illustration`}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="size-full object-cover grayscale transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 group-hover:grayscale-0"
                  />
                  <span className="absolute left-0 top-0 bg-ink px-3.5 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/75">
                    {t(post.category)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                    {t(post.date)} · {t(post.readingTime)}
                  </p>

                  <h2 className="mt-4 font-display text-lg font-bold uppercase leading-snug tracking-[0.01em] text-ink">
                    <Link to={`/blog/${post.slug}`} className="transition-colors duration-300 hover:text-accent">
                      {t(post.title)}
                    </Link>
                  </h2>

                  <p className="mt-3.5 text-[0.8125rem] leading-[1.8] text-muted">
                    {t(post.excerpt)}
                  </p>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-auto inline-flex items-center gap-2 pt-7 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:text-accent"
                  >
                    {t({ fr: 'Lire la suite', en: 'Read more' })}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {hasMore ? (
            <div className={cn('mt-14 flex justify-center')}>
              <button
                type="button"
                onClick={() => setLimit((l) => l + PAGE_SIZE)}
                className="group/btn relative inline-flex h-13 items-center justify-center gap-2.5 overflow-hidden border border-ink px-8 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:border-accent hover:text-white hover:before:scale-x-100"
              >
                <span className="relative z-10">
                  {t({ fr: 'Charger plus', en: 'Load more' })}
                </span>
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <LogoStrip />
    </>
  );
}
