import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar, { type Page } from '@/components/Navbar';
import Marquee from '@/components/Marquee';
import FloatingCta from '@/components/FloatingCta';
import PinModal from '@/components/PinModal';
import OwnerPortal from '@/components/OwnerPortal';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Gigs from '@/pages/Gigs';
import Experience from '@/pages/Experience';
import Contact from '@/pages/Contact';
import { useProjects } from '@/lib/projects';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [pinOpen, setPinOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const { projects, setProjects } = useProjects();

  const navigate = useCallback((p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="min-h-screen bg-jet">
      <Navbar
        page={page}
        onNavigate={navigate}
        onOwnerClick={() => setPinOpen(true)}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={page}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {page === 'home' && (
            <>
              <Home onNavigate={navigate} />
              <Marquee />
            </>
          )}
          {page === 'about' && (
            <>
              <About />
              <Marquee />
            </>
          )}
          {page === 'gigs' && <Gigs />}
          {page === 'experience' && (
            <Experience
              projects={projects}
              onOwnerClick={() => setPinOpen(true)}
            />
          )}
          {page === 'contact' && <Contact />}
        </motion.main>
      </AnimatePresence>

      <FloatingCta />

      <PinModal
        open={pinOpen}
        onClose={() => setPinOpen(false)}
        onSuccess={() => {
          setPinOpen(false);
          setPortalOpen(true);
        }}
      />

      <OwnerPortal
        open={portalOpen}
        onClose={() => setPortalOpen(false)}
        projects={projects}
        setProjects={setProjects}
        onSignOut={() => setPortalOpen(false)}
      />
    </div>
  );
}
