import { lazy, Suspense, useEffect, useRef, useState } from 'react';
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
import Footer from './components/Footer';
import MusicBar from './components/MusicBar';
import { MiniEqualizer } from './components/ui/magic-ui';
import HomePage from './pages/HomePage';
import { ALL_CRATE_TRACKS, CRATE_TRACKS, NAV_ITEMS } from './data/siteData';

gsap.registerPlugin(ScrollTrigger);

const BrothersPage = lazy(() => import('./pages/BrothersPage'));
const MusicPage = lazy(() => import('./pages/MusicPage'));
const MilestonePage = lazy(() => import('./pages/MilestonePage'));
const AwardsPage = lazy(() => import('./pages/AwardsPage'));
const UniversePage = lazy(() => import('./pages/UniversePage'));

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
  const lenisRef = useRef(null);
  const [activePage, setActivePage] = useState(getInitialPage);
  const [activeTrack, setActiveTrack] = useState(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [toggleSignal, setToggleSignal] = useState(0);
  const [selectedCrateCategory, setSelectedCrateCategory] = useState('Top Hits');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth inertia scrolling via Lenis synced to GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.1,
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
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  const handlePlayTrackById = (trackId) => {
    const found = findTrackById(trackId);
    if (found && activeTrack?.id !== found.id) {
      setActiveTrack(found);
    }
    handleNavigate('music');
  };

  const handlePlayInBar = (trackId) => {
    const found = findTrackById(trackId);
    if (!found) return;
    if (activeTrack?.id === found.id) {
      setToggleSignal((n) => n + 1);
    } else {
      setActiveTrack(found);
    }
  };

  const handleSelectOrToggleTrack = (track) => {
    if (!track) return;
    if (activeTrack?.id === track.id) {
      setToggleSignal((n) => n + 1);
    } else {
      setActiveTrack(track);
    }
  };

  const handleStepTrack = (delta) => {
    if (!ALL_CRATE_TRACKS.length) return;
    const currentIdx = ALL_CRATE_TRACKS.findIndex((t) => t.id === activeTrack?.id);
    const nextIdx =
      currentIdx === -1
        ? 0
        : (currentIdx + delta + ALL_CRATE_TRACKS.length) % ALL_CRATE_TRACKS.length;
    setActiveTrack(ALL_CRATE_TRACKS[nextIdx]);
  };

  const handleOpenCrateCategory = (category) => {
    if (category) {
      setSelectedCrateCategory(category);
    }
    handleNavigate('music');
  };

  const funkyBrand = (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault();
        handleNavigate('home');
      }}
      className="group relative z-20 flex items-center justify-self-start gap-2.5 rounded-full py-0.5 pr-3 pl-1 text-white transition-colors hover:bg-white/[0.05]"
    >
      <span
        className={`vinyl-surface relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 transition-transform duration-300 group-hover:scale-105 ${
          isAudioPlaying ? 'animate-vinyl-spin' : ''
        }`}
        style={{ '--vinyl-duration': '4s' }}
      >
        <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#ff1e8a] to-[#a855f7]" />
        <span className="absolute h-1 w-1 rounded-full bg-[#06050a]" />
      </span>
      <span className="font-display text-lg tracking-wider text-white">
        MEET <span className="text-[#ff1e8a]">BROS</span>
      </span>
    </a>
  );

  return (
    <MotionConfig reducedMotion="user">
      <FramerMotionConfig reducedMotion="user">
        <div className="relative flex min-h-screen flex-col bg-[#06050a] text-white">
          {/* Ambient Fixed Nocturnal Stage Glows (Zero-blur radial gradients for 60fps scroll) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            style={{ transform: 'translate3d(0, 0, 0)' }}
          >
            <div
              className="absolute -top-44 -left-40 h-[720px] w-[720px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255, 30, 138, 0.14) 0%, transparent 68%)',
              }}
            />
            <div
              className="absolute top-1/4 -right-48 h-[760px] w-[760px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(124, 58, 237, 0.16) 0%, transparent 68%)',
              }}
            />
            <div
              className="absolute -bottom-52 left-1/3 h-[680px] w-[680px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(34, 211, 238, 0.10) 0%, transparent 68%)',
              }}
            />
          </div>

          <Navbar>
            {/* Desktop Floating Console Dock */}
            <NavBody className="border border-white/14 bg-[#0b0915]/85">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#ff1e8a]/65 to-transparent"
              />
              {funkyBrand}
              <NavItems
                items={RESIZABLE_NAV_ITEMS}
                activeLink={`#${activePage}`}
                onItemClick={(item) => handleNavigate(item.link.replace('#', ''))}
              />
              <div className="relative z-20 flex items-center justify-self-end gap-2.5">
                {activeTrack ? (
                  <button
                    type="button"
                    onClick={() => handleNavigate('music')}
                    className="inline-flex w-[148px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-[#120e22]/95 px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(255,30,138,0.22)] transition hover:border-white/30"
                  >
                    <MiniEqualizer active={isAudioPlaying} color={activeTrack.color} />
                    <span className="truncate">{activeTrack.displayTitle}</span>
                  </button>
                ) : (
                  <NavbarButton
                    as="button"
                    type="button"
                    variant="gradient"
                    onClick={() => handleNavigate('music')}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] px-4 py-1.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.38)] hover:shadow-[0_0_30px_rgba(255,30,138,0.58)]"
                  >
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                      <path d="M2.5 1.8L10 6L2.5 10.2V1.8Z" />
                    </svg>
                    <span>Play Vinyls</span>
                  </NavbarButton>
                )}
              </div>
            </NavBody>

            {/* Mobile Floating Bar */}
            <MobileNav className="border border-white/14 bg-[#0b0915]/90">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#ff1e8a]/65 to-transparent"
              />
              <MobileNavHeader>
                {funkyBrand}
                <div className="flex items-center gap-2">
                  <span className="max-w-[105px] truncate rounded-full border border-[#ff1e8a]/40 bg-[#ff1e8a]/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#ff85c0]">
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
                className="rounded-3xl border border-white/14 bg-[#0b0915]/95 px-5 py-5 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
              >
                {RESIZABLE_NAV_ITEMS.map((item, idx) => {
                  const pageId = item.link.replace('#', '');
                  const isCurrent = activePage === pageId;
                  return (
                    <a
                      key={`mobile-link-${idx}`}
                      href={item.link}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(pageId);
                      }}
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
            <AnimatePresence mode="wait" onExitComplete={() => ScrollTrigger.refresh()}>
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <Suspense fallback={<div className="min-h-[65vh]" />}>
                  {activePage === 'home' && (
                    <HomePage
                      onNavigate={handleNavigate}
                      onPlayTrackById={handlePlayTrackById}
                      onPlayInBar={handlePlayInBar}
                      activeTrack={activeTrack}
                      onOpenCrateCategory={handleOpenCrateCategory}
                    />
                  )}
                  {activePage === 'brothers' && (
                    <BrothersPage
                      activeTrack={activeTrack}
                      onPlayInBar={handlePlayInBar}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {activePage === 'music' && (
                    <MusicPage
                      activeTrack={activeTrack}
                      isAudioPlaying={isAudioPlaying}
                      onSelectTrack={handleSelectOrToggleTrack}
                      activeCategory={selectedCrateCategory}
                      onSelectCategory={setSelectedCrateCategory}
                      onPlayInBar={handlePlayInBar}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {activePage === 'milestone' && (
                    <MilestonePage
                      activeTrack={activeTrack}
                      onPlayInBar={handlePlayInBar}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {activePage === 'awards' && (
                    <AwardsPage
                      activeTrack={activeTrack}
                      onPlayInBar={handlePlayInBar}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {activePage === 'universe' && (
                    <UniversePage onNavigate={handleNavigate} />
                  )}
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer hasActiveTrack={Boolean(activeTrack)} />

          <MusicBar
            track={activeTrack}
            isPlaying={isAudioPlaying}
            onPlayingChange={setIsAudioPlaying}
            toggleSignal={toggleSignal}
            onPrevTrack={() => handleStepTrack(-1)}
            onNextTrack={() => handleStepTrack(1)}
            onClose={() => {
              setActiveTrack(null);
              setIsAudioPlaying(false);
            }}
          />
        </div>
      </FramerMotionConfig>
    </MotionConfig>
  );
}
