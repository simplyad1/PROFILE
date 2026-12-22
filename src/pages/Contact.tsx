import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { fadeUp } from '@/components/Reveal';
import {
  FIVERR_DISPLAY,
  FIVERR_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PROFILE_IMAGE,
} from '@/lib/links';

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-32 pt-24 sm:px-8 sm:pt-32">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <motion.p
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-4 font-mono text-xs tracking-[0.3em] text-acid"
          >
            04 — CONTACT
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display text-6xl leading-[0.95] text-white sm:text-7xl lg:text-8xl"
          >
            READY TO
            <br />
            <span className="text-acid">LAUNCH?</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 max-w-md text-white/60"
          >
            Tell me about your business and what you need. I usually reply
            within a few hours on Instagram — and your site can be live in days,
            not months.
          </motion.p>
        </div>

        <div className="space-y-4">
          {[
            {
              href: INSTAGRAM_URL,
              icon: Instagram,
              label: 'INSTAGRAM',
              value: INSTAGRAM_HANDLE,
              featured: true,
            },
            {
              href: FIVERR_URL,
              icon: ArrowUpRight,
              label: 'FIVERR',
              value: FIVERR_DISPLAY,
              featured: false,
            },
          ].map((card, i) => (
            <motion.a
              key={card.label}
              href={card.href}
              target="_blank"
              rel="noreferrer"
              variants={fadeUp}
              custom={i + 3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`group flex items-center justify-between gap-4 rounded-2xl border p-6 transition-colors sm:p-8 ${
                card.featured
                  ? 'border-acid/40 bg-charcoal hover:border-acid hover:shadow-[0_0_40px_rgba(182,255,0,0.1)]'
                  : 'border-white/[0.08] bg-charcoal hover:border-acid/40'
              }`}
            >
              <div className="flex items-center gap-5">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                    card.featured ? 'bg-acid text-jet' : 'border border-white/15 text-acid'
                  }`}
                >
                  <card.icon size={20} />
                </span>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.25em] text-white/40">
                    {card.label}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    {card.featured && (
                      <img
                        src={PROFILE_IMAGE}
                        alt="Adi"
                        className="h-7 w-7 rounded-full object-cover ring-1 ring-[#B6FF00]/60"
                      />
                    )}
                    <p className="font-condensed text-xl font-semibold text-white">
                      {card.value}
                    </p>
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={22}
                className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-acid"
              />
            </motion.a>
          ))}
        </div>
      </div>

      <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
        <p className="font-display text-xl text-white">
          ADI. <span className="text-acid">★</span>
        </p>
        <p className="font-mono text-[11px] tracking-wider text-white/35">
          © {new Date().getFullYear()} ADI — ad1.web. BUILT WITH REACT &amp;
          TOO MUCH COFFEE.
        </p>
      </div>
    </section>
  );
}
