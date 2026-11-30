import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig as FramerMotionConfig, motion } from 'framer-motion';
import { MotionConfig } from 'motion/react';
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from './components/ui/resizable-navbar';
import Footer from './components/Footer';
import MusicBar from './components/MusicBar';
import HomePage from './pages/HomePage';
import BrothersPage from './pages/BrothersPage';
import MusicPage from './pages/MusicPage';
import AwardsPage from './pages/AwardsPage';
import UniversePage from './pages/UniversePage';
import { CRATE_TRACKS, NAV_ITEMS } from './data/siteData';

const VALID_PAGES = new Set(NAV_ITEMS.map((item) => item.id));

const RESIZABLE_NAV_ITEMS = NAV_ITEMS.map((item) => ({
  name: item.label,
  link: `#${item.id}`,
}));

function getInitialPage() {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.has(hash) ? hash : 'home';
}

function findTrackById(trackId) {
  for (const list of Object.values(CRATE_TRACKS)) {
    const match = list.find((t) => t.id === trackId);
    if (match) return match;
  }
  return null;
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [activeTrack, setActiveTrack] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '');
      if (VALID_PAGES.has(next)) {
        setActivePage(next);
        setIsMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (pageId) => {
    if (!VALID_PAGES.has(pageId)) return;
    setActivePage(pageId);
    setIsMobileMenuOpen(false);
    window.history.replaceState(null, '', `#${pageId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayTrackById = (trackId) => {
    const found = findTrackById(trackId);
    if (found) {
      setActiveTrack(found);
    }
    handleNavigate('music');
  };

  const brandLogo = (
    <a
      href="#home"
      onClick={() => handleNavigate('home')}
      className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black dark:text-white"
    >
      <img src="/favicon.svg" alt="Meet Bros logo" width={26} height={26} />
      <span className="font-display text-lg tracking-wider text-black dark:text-white">
        MEET <span className="text-[#ff4da6]">BROS</span>
      </span>
    </a>
  );

  return (
    <MotionConfig reducedMotion="user">
      <FramerMotionConfig reducedMotion="user">
        <div className="relative flex min-h-screen flex-col bg-[#06050a] text-white">
          {/* Ambient Fixed Nocturnal Stage Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          >
            <div className="absolute -top-36 -left-32 h-[520px] w-[520px] rounded-full bg-[#ff1e8a]/14 blur-[140px]" />
            <div className="absolute top-1/4 -right-40 h-[560px] w-[560px] rounded-full bg-[#7c3aed]/16 blur-[150px]" />
            <div className="absolute -bottom-44 left-1/3 h-[500px] w-[500px] rounded-full bg-[#22d3ee]/10 blur-[150px]" />
          </div>

          <Navbar className="top-3">
            {/* Desktop Navigation */}
            <NavBody>
              {brandLogo}
              <NavItems
                items={RESIZABLE_NAV_ITEMS}
                onItemClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              />
              <div className="relative z-20 flex items-center gap-4">
                <NavbarButton
                  as="button"
                  type="button"
                  variant="primary"
                  onClick={() => handleNavigate('music')}
                >
                  {activeTrack ? 'Now Playing' : 'Play Vinyls'}
                </NavbarButton>
              </div>
            </NavBody>

            {/* Mobile Navigation */}
            <MobileNav>
              <MobileNavHeader>
                {brandLogo}
                <MobileNavToggle
                  isOpen={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                />
              </MobileNavHeader>

              <MobileNavMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
              >
                {RESIZABLE_NAV_ITEMS.map((item, idx) => (
                  <a
                    key={`mobile-link-${idx}`}
                    href={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="relative text-neutral-600 dark:text-neutral-300"
                  >
                    <span className="block">{item.name}</span>
                  </a>
                ))}
                <div className="flex w-full flex-col gap-4">
                  <NavbarButton
                    as="button"
                    type="button"
                    onClick={() => handleNavigate('music')}
                    variant="primary"
                    className="w-full"
                  >
                    {activeTrack ? 'Now Playing' : 'Play Vinyls'}
                  </NavbarButton>
                </div>
              </MobileNavMenu>
            </MobileNav>
          </Navbar>

          <main className="relative z-10 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {activePage === 'home' && (
                  <HomePage
                    onNavigate={handleNavigate}
                    onPlayTrackById={handlePlayTrackById}
                  />
                )}
                {activePage === 'brothers' && <BrothersPage />}
                {activePage === 'music' && (
                  <MusicPage
                    activeTrack={activeTrack}
                    onSelectTrack={setActiveTrack}
                  />
                )}
                {activePage === 'awards' && <AwardsPage />}
                {activePage === 'universe' && <UniversePage />}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer />

          <MusicBar track={activeTrack} onClose={() => setActiveTrack(null)} />
        </div>
      </FramerMotionConfig>
    </MotionConfig>
  );
}
