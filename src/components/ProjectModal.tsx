import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, X } from 'lucide-react';
import { getProjectImages, type Project } from '@/lib/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const images = project ? getProjectImages(project) : [];
  const hasMultiple = images.length > 1;
  const safeIndex = Math.min(imageIndex, Math.max(0, images.length - 1));

  useEffect(() => {
    if (project) {
      setImageIndex(0);
      setCopied(false);
    }
  }, [project]);

  const prevImage = () => {
    if (images.length === 0) return;
    setImageIndex((i) => (i - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    if (images.length === 0) return;
    setImageIndex((i) => (i + 1) % images.length);
  };

  const copyUrl = async () => {
    if (!project) return;
    try {
      await navigator.clipboard.writeText(project.liveUrl);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = project.liveUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/85 px-4 py-10 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-4xl rounded-3xl border border-white/10 bg-charcoal"
            initial={{ scale: 0.94, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] p-5 sm:px-8">
              <h3 className="font-display text-2xl text-white sm:text-3xl">
                {project.title}
              </h3>
              <button
                onClick={onClose}
                className="rounded-full border border-white/10 p-2.5 text-white/70 transition-colors hover:border-acid hover:text-acid"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <div className="mb-5 flex items-center justify-end">
                <span className="rounded-full border border-acid/40 bg-acid/5 px-3 py-1 font-mono text-[10px] tracking-widest text-acid">
                  {project.category}
                </span>
              </div>

              <div className="flex justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-jet">
                <div className="w-full">
                  <div className="relative">
                    <div className="flex items-center gap-2 border-b border-white/[0.08] bg-[#161616] px-4 py-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      {hasMultiple && (
                        <span className="ml-auto font-mono text-[10px] tracking-widest text-white/40">
                          {safeIndex + 1} / {images.length}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      {images.length > 0 && (
                        <img
                          key={images[safeIndex]}
                          src={images[safeIndex]}
                          alt={`${project.title} screenshot ${safeIndex + 1}`}
                          className="aspect-[16/9] w-full object-cover object-top"
                        />
                      )}

                      {hasMultiple && (
                        <>
                          <button
                            onClick={prevImage}
                            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/60 p-2.5 text-white backdrop-blur-sm transition-colors hover:border-acid hover:text-acid"
                            aria-label="Previous screenshot"
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            onClick={nextImage}
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/60 p-2.5 text-white backdrop-blur-sm transition-colors hover:border-acid hover:text-acid"
                            aria-label="Next screenshot"
                          >
                            <ChevronRight size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {hasMultiple && (
                    <div className="flex items-center justify-center gap-2 border-t border-white/[0.08] px-4 py-3">
                      {images.map((src, i) => (
                        <button
                          key={`${i}-${src.slice(0, 32)}`}
                          onClick={() => setImageIndex(i)}
                          className={`overflow-hidden rounded-md border transition-all ${
                            i === safeIndex
                              ? 'border-acid opacity-100'
                              : 'border-white/10 opacity-40 hover:opacity-70'
                          }`}
                          aria-label={`Go to screenshot ${i + 1}`}
                        >
                          <img
                            src={src}
                            alt=""
                            className="h-9 w-14 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-white/60 sm:text-base">
                {project.fullDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-acid/40 bg-acid/5 px-3 py-1 font-mono text-[11px] text-acid"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-acid py-4 font-condensed text-sm font-semibold tracking-[0.15em] text-jet shadow-[0_0_35px_rgba(182,255,0,0.25)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  LAUNCH LIVE SITE
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <button
                  onClick={copyUrl}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 font-condensed text-sm font-semibold tracking-[0.15em] text-white transition-colors hover:border-acid hover:text-acid"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'COPIED!' : 'COPY URL'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
