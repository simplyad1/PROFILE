import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { fadeUp } from '@/components/Reveal';
import { FIVERR_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/links';

const gigs = [
  {
    title: 'STARTER LANDING PAGE',
    price: '$80',
    desc: '1-page responsive landing page with clean UI, animations & contact form. 3-day delivery • 3 revisions.',
    featured: false,
  },
  {
    title: 'BUSINESS WEBSITE',
    badge: 'BEST VALUE',
    price: '$140',
    desc: 'Most popular — up to 4 pages with custom UI, interactive map, animations, SEO & mobile layout. 5-day delivery • 5 revisions.',
    featured: true,
  },
  {
    title: 'PRO WEBSITE + LIVE LAUNCH',
    price: '$220',
    desc: 'Up to 7 pages with full custom design, forms, animations, SEO & live hosting deployment. 7-day delivery • Unlimited revisions.',
    featured: false,
  },
];

export default function Gigs() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-16 select-none text-center font-display text-[16vw] leading-none text-white/[0.07] sm:top-24"
      >
        CHOOSE YOUR GIG
      </span>

      <div className="relative mx-auto max-w-7xl">
        <motion.p
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-4 font-mono text-xs tracking-[0.3em] text-acid"
        >
          02 — GIGS
        </motion.p>
        <motion.h2
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl font-display text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl"
        >
          PICK YOUR <span className="text-acid">PACKAGE</span>
        </motion.h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {gigs.map((gig, i) => (
            <motion.div
              key={gig.title}
              variants={fadeUp}
              custom={i + 2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white text-jet shadow-[0_20px_60px_rgba(0,0,0,0.5)] ${
                gig.featured ? 'ring-2 ring-acid' : ''
              }`}
            >
              {gig.featured && (
                <div className="h-2.5 w-full bg-acid" />
              )}

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="max-w-[220px] font-display text-2xl leading-tight">
                      {gig.title}
                    </h3>
                    {gig.badge && (
                      <span className="mt-3 inline-block rounded-full bg-jet px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-acid">
                        ★ {gig.badge}
                      </span>
                    )}
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-jet/15 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-jet group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <p className="mt-6 flex-1 text-sm leading-relaxed text-jet/70">
                  {gig.desc}
                </p>

                <p className="mt-6 font-display text-5xl">{gig.price}</p>

                <div className="mt-8 border-t border-jet/10 pt-6">
                  <a
                    href={FIVERR_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-jet py-3.5 font-condensed text-sm font-semibold tracking-[0.15em] text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    ORDER ON FIVERR
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[11px] text-jet/50 transition-colors hover:text-jet"
                  >
                    <Instagram size={12} />
                    DM {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          variants={fadeUp}
          custom={5}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 text-center font-mono text-[11px] tracking-[0.15em] text-white/40"
        >
          "PRICES IN USD — DM {INSTAGRAM_HANDLE.toUpperCase()} ON INSTAGRAM FOR
          CUSTOM QUOTES"
        </motion.p>
      </div>
    </section>
  );
}
