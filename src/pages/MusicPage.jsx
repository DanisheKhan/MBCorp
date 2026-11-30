import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CRATE_CATEGORIES,
  CRATE_TRACKS,
  DISCOGRAPHY_ERAS,
  TRACK_STORIES,
} from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function MusicPage({ activeTrack, onSelectTrack }) {
  const pageRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('Top Hits');
  const tracks = CRATE_TRACKS[activeCategory] || CRATE_TRACKS['Top Hits'];

  const featuredTrack = activeTrack || CRATE_TRACKS['Top Hits'][0];
  const storyMeta = TRACK_STORIES[featuredTrack.id] || {
    bpm: '120 BPM',
    mood: 'High-Energy Bollywood Anthem',
    story:
      'Signature Meet Bros production combining punchy rhythms, bright synth hooks, and arena-sized chorus energy.',
  };

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from('.era-card', {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.era-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleVinylTap = (track) => {
    if (activeTrack && activeTrack.id === track.id) {
      window.open(track.youtubeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onSelectTrack(track);
  };

  return (
    <div
      ref={pageRef}
      className="mx-auto max-w-6xl space-y-20 px-4 pt-12 pb-12 sm:px-6 sm:pt-16 lg:px-8"
    >
      <div>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-baseline gap-3">
            <h1 className="font-display text-5xl tracking-wide text-white uppercase sm:text-6xl">
              THE
            </h1>
            <span className="font-serif-accent text-5xl text-[#ff3b9a] sm:text-6xl">
              crate
            </span>
          </div>
          <p className="mt-4 max-w-xl text-base text-white/65 sm:text-lg">
            Tap a vinyl to play it. Tap the spinning record again to open it on
            YouTube.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {CRATE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? 'text-[#09080f]'
                    : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="crate-category-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#d9f99d] shadow-[0_0_22px_rgba(217,249,157,0.35)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Vinyl Crate Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5"
          >
            {tracks.map((track, idx) => {
              const isPlaying = activeTrack?.id === track.id;

              return (
                <motion.button
                  key={track.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  onClick={() => handleVinylTap(track)}
                  className="group flex cursor-pointer flex-col items-center text-center focus:outline-none"
                >
                  {/* Vinyl Disc Container */}
                  <div className="relative w-full max-w-[180px] p-1.5">
                    {isPlaying && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1.05 }}
                        className="pointer-events-none absolute inset-0 rounded-full blur-xl"
                        style={{ backgroundColor: track.glow }}
                      />
                    )}

                    <motion.div
                      whileHover={
                        !isPlaying ? { scale: 1.05, rotate: 14 } : { scale: 1.03 }
                      }
                      animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                      transition={
                        isPlaying
                          ? { repeat: Infinity, duration: 3.6, ease: 'linear' }
                          : { type: 'spring', stiffness: 260, damping: 20 }
                      }
                      className="vinyl-surface relative flex aspect-square w-full items-center justify-center rounded-full"
                      style={
                        isPlaying
                          ? {
                              boxShadow: `0 0 0 2.5px ${track.color}, 0 0 36px ${track.glow}`,
                            }
                          : undefined
                      }
                    >
                      <div className="pointer-events-none absolute inset-4 rounded-full border border-white/[0.06]" />
                      <div className="pointer-events-none absolute inset-8 rounded-full border border-white/[0.05]" />

                      <div
                        className="relative flex h-[34%] w-[34%] items-center justify-center rounded-full shadow-inner transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundColor: track.color }}
                      >
                        <span className="font-display text-lg text-[#09080f] sm:text-xl">
                          {track.letter}
                        </span>
                        <span className="absolute h-2 w-2 rounded-full bg-[#09080f]/85" />
                      </div>
                    </motion.div>

                    {/* Pivoting Turntable Tonearm */}
                    <motion.svg
                      width="54"
                      height="68"
                      viewBox="0 0 54 68"
                      fill="none"
                      aria-hidden="true"
                      initial={false}
                      animate={{ rotate: isPlaying ? 22 : -14 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                      style={{ transformOrigin: '42px 12px' }}
                      className="pointer-events-none absolute -top-2 -right-2 z-20 drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
                    >
                      <circle
                        cx="42"
                        cy="12"
                        r="7"
                        fill="#18181b"
                        stroke="rgba(255,255,255,0.28)"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="42"
                        cy="12"
                        r="2.5"
                        fill={isPlaying ? track.color : '#a1a1aa'}
                      />
                      <path
                        d="M42 12L26 42L19 52"
                        stroke="#e4e4e7"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect
                        x="14"
                        y="49"
                        width="8"
                        height="11"
                        rx="2"
                        transform="rotate(32 14 49)"
                        fill={isPlaying ? track.color : '#52525b'}
                      />
                    </motion.svg>
                  </div>

                  {/* Track Info */}
                  <h2 className="font-display mt-4 text-lg tracking-wide text-white uppercase transition-colors group-hover:text-[#ff4da6] sm:text-xl">
                    {track.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-white/55">{track.subtitle}</p>
                  {track.metric && (
                    <p className="font-display mt-1 text-base tracking-wide text-[#fef08a]">
                      {track.metric}
                    </p>
                  )}

                  <div className="mt-1.5 h-4">
                    {isPlaying && (
                      <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block text-[10px] font-bold tracking-[0.18em] text-[#ff85c0] uppercase"
                      >
                        Tap again → YouTube ↗
                      </motion.span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CRATE SPOTLIGHT (Story Behind The Active Vinyl) */}
      <section>
        <div className="mb-7 flex items-baseline gap-3">
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            CRATE
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            spotlight
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={featuredTrack.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: featuredTrack.color }}
            />

            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-widest uppercase"
                    style={{
                      borderColor: `${featuredTrack.color}60`,
                      color: featuredTrack.color,
                      backgroundColor: `${featuredTrack.color}18`,
                    }}
                  >
                    {activeTrack ? 'Currently Spinning' : 'Featured Hit'}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-white/75 uppercase">
                    {storyMeta.bpm}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-white/75 uppercase">
                    {storyMeta.mood}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-3xl tracking-wide text-white uppercase sm:text-4xl">
                  {featuredTrack.displayTitle}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-widest text-white/50 uppercase">
                  {featuredTrack.subtitle} &middot; {featuredTrack.metric} Streams &amp; Views
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                  {storyMeta.story}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <button
                  type="button"
                  onClick={() => onSelectTrack(featuredTrack)}
                  className="cursor-pointer rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-xs font-bold text-white transition hover:border-white/40 hover:bg-white/15"
                >
                  {activeTrack?.id === featuredTrack.id ? 'Spinning ♪' : 'Spin Record ▶'}
                </button>
                <a
                  href={featuredTrack.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#09080f] transition hover:scale-105"
                >
                  Open YouTube ↗
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* DISCOGRAPHY ERAS */}
      <section>
        <div className="mb-7 flex items-baseline gap-3">
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            ERA
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            timeline
          </span>
        </div>

        <div className="era-grid grid grid-cols-1 gap-5 md:grid-cols-3">
          {DISCOGRAPHY_ERAS.map((era) => (
            <motion.button
              key={era.era}
              type="button"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveCategory(era.category)}
              className="era-card group cursor-pointer rounded-2xl border border-white/12 bg-white/[0.025] p-6 text-left backdrop-blur-sm transition-colors hover:border-white/30"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-display text-2xl"
                  style={{ color: era.accent }}
                >
                  {era.era}
                </span>
                <span className="text-[11px] font-semibold text-white/45 transition-colors group-hover:text-white">
                  Filter: {era.category} &rarr;
                </span>
              </div>
              <h3 className="font-display mt-3 text-xl tracking-wide text-white uppercase">
                {era.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {era.summary}
              </p>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
}
