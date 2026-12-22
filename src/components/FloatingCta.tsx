import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_URL } from '@/lib/links';

export default function FloatingCta() {
  return (
    <motion.a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 22 }}
      whileHover={{ y: -4 }}
      className="group fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-white px-5 py-3.5 font-condensed text-sm font-semibold tracking-[0.15em] text-jet shadow-[0_8px_30px_rgba(0,0,0,0.6)] sm:bottom-8 sm:right-8"
    >
      {/* double outline hover ring */}
      <span className="pointer-events-none absolute -inset-1.5 rounded-full border border-white/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute -inset-3 rounded-full border border-white/20 opacity-0 transition-opacity duration-300 delay-75 group-hover:opacity-100" />
      DM @SIMPLY.AD1
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </motion.a>
  );
}
