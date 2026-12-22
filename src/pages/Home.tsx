import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Gauge,
  LayoutTemplate,
  MonitorSmartphone,
  Rocket,
  Server,
  Sparkles,
} from 'lucide-react';
import { fadeUp } from '@/components/Reveal';
import type { Page } from '@/components/Navbar';

const strip = [
  { icon: LayoutTemplate, label: 'CUSTOM UI' },
  { icon: Sparkles, label: 'REACT & TS' },
  { icon: Gauge, label: 'FAST DELIVERY' },
  { icon: MonitorSmartphone, label: 'MOBILE FIRST' },
  { icon: Rocket, label: 'ANIMATIONS' },
  { icon: Server, label: 'LIVE HOSTING' },
];

export default function Home({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-44">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #B6FF00 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.p
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="visible"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-acid/30 bg-acid/5 px-4 py-1.5 font-mono text-xs text-acid"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
          </span>
          AVAILABLE FOR NEW PROJECTS
        </motion.p>

        <motion.h1
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="visible"
          className="max-w-5xl font-display text-[13vw] leading-[0.95] text-white sm:text-7xl md:text-8xl lg:text-[7.5rem]"
        >
          WEBSITES THAT
          <br />
          ACTUALLY <span className="text-acid">CONVERT.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="visible"
          className="mt-7 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
        >
          Freelance web designer &amp; frontend developer building fast,
          mobile-responsive websites for businesses, gyms, and startups — from
          custom UI to live launch.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => onNavigate('gigs')}
            className="group flex items-center gap-2 rounded-full bg-white px-7 py-4 font-condensed text-sm font-semibold tracking-[0.15em] text-jet transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            VIEW GIGS
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
          <button
            onClick={() => onNavigate('experience')}
            className="rounded-full border border-white/20 px-7 py-4 font-condensed text-sm font-semibold tracking-[0.15em] text-white transition-colors hover:border-acid hover:text-acid"
          >
            EXPERIENCE
          </button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20 mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-6"
        >
          {strip.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="group flex flex-col gap-3 bg-charcoal p-5 transition-colors hover:bg-[#131313]"
            >
              <Icon
                size={20}
                className="text-acid transition-transform duration-300 group-hover:scale-110"
              />
              <span className="font-mono text-[11px] tracking-[0.15em] text-white/70">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
