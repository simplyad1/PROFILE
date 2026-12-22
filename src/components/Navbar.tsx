import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE_IMAGE } from '@/lib/links';

export type Page = 'home' | 'about' | 'gigs' | 'experience' | 'contact';

const LINKS: { label: Page; text: string }[] = [
  { label: 'home', text: 'HOME' },
  { label: 'about', text: 'ABOUT' },
  { label: 'gigs', text: 'GIGS' },
  { label: 'experience', text: 'EXPERIENCE' },
  { label: 'contact', text: 'CONTACT' },
];

interface NavbarProps {
  page: Page;
  onNavigate: (page: Page) => void;
  onOwnerAccess: () => void;
}

export default function Navbar({ page, onNavigate, onOwnerAccess }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const tapTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (p: Page) => {
    onNavigate(p);
    setMenuOpen(false);
  };

  const handleLogoTap = () => {
    go('home');

    const nextTapCount = tapCount + 1;
    if (nextTapCount >= 5) {
      if (tapTimer.current !== null) {
        window.clearTimeout(tapTimer.current);
        tapTimer.current = null;
      }
      setTapCount(0);
      onOwnerAccess();
      return;
    }

    setTapCount(nextTapCount);
    if (tapTimer.current !== null) {
      window.clearTimeout(tapTimer.current);
    }
    tapTimer.current = window.setTimeout(() => {
      setTapCount(0);
      tapTimer.current = null;
    }, 2500);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-jet/70 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <button
            onClick={handleLogoTap}
            className="flex touch-manipulation select-none items-center gap-1.5 text-left"
          >
            <span className="font-display text-2xl leading-none text-white sm:text-3xl">
              ADI
            </span>
            <img
              src={PROFILE_IMAGE}
              alt="Adi"
              className="h-9 w-9 rounded-full object-cover ring-2 ring-[#B6FF00]/60"
            />
            <span className="font-mono text-[10px] tracking-[0.25em] text-white/50">
              WEB DESIGNER
            </span>
          </button>

          <div className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.label)}
                className={`group relative font-condensed text-sm font-medium tracking-[0.18em] transition-colors ${
                  page === l.label ? 'text-acid' : 'text-white/60 hover:text-white'
                }`}
              >
                {l.text}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-acid transition-all duration-300 ${
                    page === l.label ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-full border border-white/10 p-2.5 text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[70] lg:hidden"
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-4/5 max-w-xs flex-col border-l border-white/10 bg-charcoal p-7"
              variants={{
                hidden: { x: '100%' },
                visible: { x: 0 },
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="font-display text-2xl text-white">MENU</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full border border-white/10 p-2.5 text-white"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {LINKS.map((l, i) => (
                  <motion.button
                    key={l.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                    onClick={() => go(l.label)}
                    className={`rounded-xl px-4 py-4 text-left font-display text-3xl transition-colors ${
                      page === l.label
                        ? 'bg-white/5 text-acid'
                        : 'text-white hover:text-acid'
                    }`}
                  >
                    {l.text}
                  </motion.button>
                ))}
              </div>
              <div className="mt-auto pt-8">
                <p className="font-mono text-xs text-white/40">
                  DM <span className="text-acid">@ad1.dev</span> TO WORK
                  TOGETHER
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
