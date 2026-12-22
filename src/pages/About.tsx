import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  GraduationCap,
  Languages,
  Rocket,
  User,
} from 'lucide-react';
import { fadeUp } from '@/components/Reveal';
import { PROFILE_IMAGE } from '@/lib/links';

const bento = [
  {
    icon: User,
    title: 'WHO I AM',
    body: "Adi (Aditya Negi) — 1st-year B.Tech ECE student at GBPIET Ghurdauri, Uttarakhand, India. Designer's eye, developer's hands.",
    className: 'sm:col-span-2',
  },
  {
    icon: Code2,
    title: 'FRONTEND STACK',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'HTML & CSS'],
    className: '',
  },
  {
    icon: Database,
    title: 'BACKEND & LANGUAGES',
    tags: ['Supabase', 'Python', 'C'],
    className: '',
  },
  {
    icon: GraduationCap,
    title: 'CERTIFICATIONS',
    tags: [
      'Python Essentials (Cisco)',
      'Intro to Cybersecurity (Cisco)',
      'AI Literacy (IBM SkillsBuild)',
    ],
    className: 'sm:col-span-2',
  },
  {
    icon: Languages,
    title: 'LANGUAGES',
    tags: ['English — Fluent', 'Hindi — Native'],
    className: '',
  },
  {
    icon: Rocket,
    title: 'DELIVERY PROMISE',
    body: 'End-to-end launch on your hosting — Hostinger or your preferred provider. Your site goes live, not just into a folder.',
    className: 'sm:col-span-2',
  },
];

export default function About() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <motion.img
            src={PROFILE_IMAGE}
            alt="Adi"
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-8 h-44 w-44 rounded-full object-cover ring-2 ring-[#B6FF00]/60 ring-offset-4 ring-offset-jet sm:h-52 sm:w-52"
          />
          <motion.p
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-4 font-mono text-xs tracking-[0.3em] text-acid"
          >
            01 — ABOUT
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl"
          >
            BUILT FOR
            <br />
            <span className="text-acid">REAL RESULTS</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-6 max-w-sm text-white/60"
          >
            No bloated templates. No clutter. Just clean, fast, hand-built
            websites that make your business look the part.
          </motion.p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {bento.map((card, i) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`group rounded-2xl border border-white/[0.08] bg-charcoal p-6 transition-colors hover:border-acid/40 hover:shadow-[0_0_40px_rgba(182,255,0,0.07)] ${card.className}`}
            >
              <card.icon
                size={22}
                className="text-acid transition-transform duration-300 group-hover:scale-110"
              />
              <h3 className="mt-4 font-condensed text-lg font-semibold tracking-[0.12em] text-white">
                {card.title}
              </h3>
              {card.body && (
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {card.body}
                </p>
              )}
              {card.tags && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {card.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-white/70 transition-colors group-hover:border-acid/40 group-hover:text-acid"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
