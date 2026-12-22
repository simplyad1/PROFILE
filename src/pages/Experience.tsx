import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { fadeUp } from '@/components/Reveal';
import ProjectModal from '@/components/ProjectModal';
import type { Project, ProjectCategory } from '@/lib/projects';

const FILTERS: ('ALL' | ProjectCategory)[] = ['ALL', 'BUSINESS', 'WEB APP', 'GAMES'];

interface ExperienceProps {
  projects: Project[];
  onOwnerClick: () => void;
}

export default function Experience({ projects, onOwnerClick }: ExperienceProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('ALL');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () =>
      projects.filter(
        (p) =>
          p.visibility === 'public' &&
          (filter === 'ALL' || p.category === filter),
      ),
    [projects, filter],
  );

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <motion.p
        variants={fadeUp}
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-4 font-mono text-xs tracking-[0.3em] text-acid"
      >
        03 — EXPERIENCE
      </motion.p>
      <motion.h2
        variants={fadeUp}
        custom={1}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="font-display text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl"
      >
        EXPLORE MY <span className="text-acid">WORK</span>
      </motion.h2>

      <motion.div
        variants={fadeUp}
        custom={2}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full px-5 py-2.5 font-mono text-xs tracking-[0.15em] transition-colors ${
              filter === f
                ? 'text-jet'
                : 'border border-white/10 text-white/60 hover:border-acid/50 hover:text-acid'
            }`}
          >
            {filter === f && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-acid"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{f}</span>
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        {visible.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid-texture mt-12 flex flex-col items-center rounded-3xl border border-white/[0.08] bg-charcoal px-6 py-20 text-center sm:py-28"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-acid/30 bg-acid/5">
              <Lock size={22} className="text-acid" />
            </div>
            <h3 className="font-display text-4xl text-white sm:text-5xl">
              NEW BUILDS DROPPING SOON.
            </h3>
            <p className="mt-4 max-w-sm font-mono text-xs leading-relaxed tracking-wider text-white/40">
              THIS GALLERY IS CURATED BY THE OWNER. FIRST PROJECTS ARE BEING
              PREPPED FOR LAUNCH.
            </p>
            <button
              onClick={onOwnerClick}
              className="mt-8 flex items-center gap-2 rounded-full border border-acid/50 px-6 py-3.5 font-condensed text-sm font-semibold tracking-[0.15em] text-acid transition-colors hover:bg-acid hover:text-jet"
            >
              <Lock size={14} />
              OWNER: UPLOAD FIRST PROJECT
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`list-${filter}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-12 space-y-8"
          >
            {visible.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={() => setSelected(project)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      onClick={onOpen}
      className="group cursor-pointer overflow-hidden rounded-3xl border border-white/[0.08] bg-charcoal transition-colors hover:border-acid/40"
    >
      {/* macOS browser frame */}
      <div className="border-b border-white/[0.08] bg-[#161616] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          <span className="ml-4 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-white/40">
            {project.liveUrl.replace(/^https?:\/\//, '')}
          </span>
        </div>
      </div>

      <div className="overflow-hidden">
        <motion.img
          src={project.previewImage}
          alt={project.title}
          className="aspect-[21/9] w-full object-cover object-top"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="flex items-center justify-between gap-4 p-6 sm:p-8">
        <div className="flex items-baseline gap-5">
          <span className="font-display text-2xl text-acid sm:text-3xl">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="font-display text-xl text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 max-w-lg truncate text-sm text-white/50">
              {project.shortDescription}
            </p>
          </div>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-acid group-hover:bg-acid group-hover:text-jet">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </motion.article>
  );
}
