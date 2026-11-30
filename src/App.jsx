import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import ScrollProgressTrack from './components/ScrollProgressTrack';
import Footer from './components/Footer';
import MusicBar from './components/MusicBar';
import HomePage from './pages/HomePage';
import BrothersPage from './pages/BrothersPage';
import MusicPage from './pages/MusicPage';
import AwardsPage from './pages/AwardsPage';
import UniversePage from './pages/UniversePage';
import { CRATE_TRACKS, NAV_ITEMS } from './data/siteData';

gsap.registerPlugin(ScrollTrigger);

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
  const lenisRef = useRef(null);

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Refresh ScrollTrigger measurements after page transition settles
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);
    return () => clearTimeout(timer);
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '');
      if (VALID_PAGES.has(next)) {
        setActivePage(next);
        setIsMobileMenuOpen(false);
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: false });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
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
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: false });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePlayTrackById = (trackId) => {
    const found = findTrackById(trackId);
    if (found) {
      setActiveTrack(found);
    }
    handleNavigate('music');
  };

  const funkyBrand = (
    <a
      href="#home"
      onClick={() => handleNavigate('home')}
      className="group relative z-20 flex items-center gap-2 rounded-full px-2.5 py-1 text-sm font-normal text-white transition-colors hover:bg-white/[0.06]"
    >
      <span className="font-display text-lg tracking-wider text-white">
        MEET <span className="text-[#ff4da6]">BROS</span>
      </span>
    </a>
  );

  return (
    <MotionConfig reducedMotion="user">
      <FramerMotionConfig reducedMotion="user">
        <div className="relative flex min-h-screen flex-col bg-[#06050a] text-white">
          <ScrollProgressTrack />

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
            {/* Desktop / Mac Dock Bar */}
            <NavBody className="rounded-full border border-[#ff1e8a]/25 bg-[#0c0816]/80 px-4 py-2 backdrop-blur-2xl shadow-[0_12px_40px_rgba(255,30,138,0.18),inset_0_1px_0_rgba(255,255,255,0.16)] dark:bg-[#0c0816]/85">
              {funkyBrand}
              <NavItems
                items={RESIZABLE_NAV_ITEMS}
                activeLink={`#${activePage}`}
                className="font-semibold tracking-wide text-white/75 hover:text-white"
                onItemClick={(item) => handleNavigate(item.link.replace('#', ''))}
              />
              <div className="relative z-20 flex items-center gap-3">
                <NavbarButton
                  as="button"
                  type="button"
                  variant="gradient"
                  onClick={() => handleNavigate('music')}
                  className="rounded-full border border-white/20 bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] px-4 py-1.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.45)]"
                >
                  {activeTrack ? '♪ Playing' : 'Play Vinyls'}
                </NavbarButton>
              </div>
            </NavBody>

            {/* Mobile / Web Bar */}
            <MobileNav className="rounded-full border border-[#ff1e8a]/30 bg-[#0c0816]/85 px-4 py-2 backdrop-blur-2xl shadow-[0_10px_32px_rgba(168,85,247,0.22),inset_0_1px_0_rgba(255,255,255,0.15)] dark:bg-[#0c0816]/88">
              <MobileNavHeader>
                {funkyBrand}
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full border border-[#ff1e8a]/40 bg-[#ff1e8a]/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#ff85c0]">
                    {NAV_ITEMS.find((i) => i.id === activePage)?.label}
                  </span>
                  <MobileNavToggle
                    isOpen={isMobileMenuOpen}
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                  />
                </div>
              </MobileNavHeader>

              <MobileNavMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                className="rounded-3xl border border-[#ff1e8a]/30 bg-[#0b0814]/95 px-6 py-6 backdrop-blur-2xl shadow-[0_24px_60px_rgba(255,30,138,0.28)] dark:bg-[#0b0814]/95"
              >
                {RESIZABLE_NAV_ITEMS.map((item, idx) => {
                  const isCurrent = `#${activePage}` === item.link;
                  return (
                    <a
                      key={`mobile-link-${idx}`}
                      href={item.link}
                      onClick={() => handleNavigate(item.link.replace('#', ''))}
                      className={`font-display relative flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-xl tracking-wide uppercase transition-colors ${
                        isCurrent
                          ? 'bg-white/[0.06] text-[#ff4da6]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      <span>{item.name}</span>
                      {isCurrent && (
                        <span className="h-2 w-2 rounded-full bg-[#ff1e8a] shadow-[0_0_10px_#ff1e8a]" />
                      )}
                    </a>
                  );
                })}
                <div className="mt-2 flex w-full flex-col gap-3">
                  <NavbarButton
                    as="button"
                    type="button"
                    onClick={() => handleNavigate('music')}
                    variant="gradient"
                    className="w-full rounded-full border border-white/20 bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] py-2.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.45)]"
                  >
                    {activeTrack ? '♪ Now Playing' : 'Play Vinyls ▶'}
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
                    activeTrack={activeTrack}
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
