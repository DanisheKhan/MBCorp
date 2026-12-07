import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CRATE_CATEGORIES, CRATE_TRACKS } from '../data/siteData';
import StudioMixer from '../components/StudioMixer';
import PlatformReactions from '../components/PlatformReactions';
import { MiniEqualizer } from '../components/ui/magic-ui';
import { PageNextStep, PageShell, PillTabs, SectionHeader } from '../components/ui/layout-primitives';

export default function MusicPage({
  activeTrack,
  isAudioPlaying = false,
  onSelectTrack,
  activeCategory = 'Top Hits',
  onSelectCategory,
  onPlayInBar,
  onNavigate,
}) {
  const [hoveredTrackId, setHoveredTrackId] = useState(null);
  const tracks = CRATE_TRACKS[activeCategory] || CRATE_TRACKS['Top Hits'];
  const setActiveCategory = (category) => onSelectCategory?.(category);

  const handleVinylTap = (track) => {
    onSelectTrack(track);
  };

  return (
    <PageShell>
      <section>
        <SectionHeader
          as="h1"
          primary="THE"
          accent="crate"
          subtitle="Tap a vinyl to stream audio directly on the website. Tap the active record again to pause or resume."
          className="mb-6"
        />

        {/* Category Filter Pills */}
        <PillTabs
          layoutId="crate-category-pill"
          variant="lime"
          value={activeCategory}
          onChange={setActiveCategory}
          items={CRATE_CATEGORIES}
        />

      {/* Vinyl Crate Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
          onMouseLeave={() => setHoveredTrackId(null)}
          className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-5"
        >
          {tracks.map((track, idx) => {
            const isSelected = activeTrack?.id === track.id;
            const isPlaying = isSelected && isAudioPlaying;
            const isHovered = hoveredTrackId === track.id;
            const isDimmed = hoveredTrackId !== null && !isHovered && !isSelected;

            return (
              <motion.button
                key={track.id}
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{
                  opacity: isDimmed ? 0.45 : 1,
                  scale: isDimmed ? 0.96 : 1,
                }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.3, delay: isDimmed ? 0 : idx * 0.04 }}
                onMouseEnter={() => setHoveredTrackId(track.id)}
                onClick={() => handleVinylTap(track)}
                className="group relative flex cursor-pointer flex-col items-center text-center focus:outline-none"
              >
                {/* Vinyl Disc Container */}
                <div className="relative w-full max-w-[180px] p-2">
                  {/* Circular neon ambient halo */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-2 rounded-full blur-2xl transition-opacity duration-300 ${
                      isSelected
                        ? 'opacity-95'
                        : isHovered
                          ? 'opacity-80'
                          : 'opacity-0'
                    }`}
                    style={{ backgroundColor: track.glow }}
                  />

                  {/* Concentric circular sonic pulse ring on hover/play */}
                  {(isHovered || isSelected) && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0.65, scale: 0.95 }}
                      animate={{
                        opacity: [0.65, 0, 0.65],
                        scale: [0.96, 1.14, 0.96],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: isPlaying ? 1.8 : 2.4,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-0 rounded-full border-2"
                      style={{ borderColor: track.color }}
                    />
                  )}

                  {/* Turntable Tonearm Needle */}
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      rotate: isPlaying ? 6 : isHovered || isSelected ? 2 : -26,
                      opacity: isSelected || isHovered ? 1 : 0.35,
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    style={{ transformOrigin: '82% 14%' }}
                    className="pointer-events-none absolute -top-2 -right-2 z-20 h-16 w-16"
                  >
                    <svg viewBox="0 0 64 64" fill="none" className="h-full w-full drop-shadow-md">
                      <circle cx="52" cy="10" r="4.5" fill="#e4e4e7" stroke="#18181b" strokeWidth="1.5" />
                      <path
                        d="M52 14L44 38L32 48"
                        stroke="rgba(255,255,255,0.85)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect
                        x="26"
                        y="45"
                        width="8"
                        height="5"
                        rx="1.5"
                        transform="rotate(-38 26 45)"
                        fill={track.color}
                      />
                    </svg>
                  </motion.div>

                  {/* Circular Vinyl Disc */}
                  <motion.div
                    animate={
                      isPlaying
                        ? { rotate: 360, scale: 1.05 }
                        : isHovered
                          ? { rotate: 28, scale: 1.07 }
                          : { rotate: 0, scale: 1 }
                    }
                    transition={
                      isPlaying
                        ? {
                            rotate: { repeat: Infinity, duration: 3.4, ease: 'linear' },
                            scale: { type: 'spring', stiffness: 260, damping: 20 },
                          }
                        : { type: 'spring', stiffness: 260, damping: 20 }
                    }
                    className="vinyl-surface relative flex aspect-square w-full items-center justify-center rounded-full"
                    style={
                      isPlaying || isHovered
                        ? {
                            boxShadow: `0 0 0 2px ${track.color}, 0 0 34px ${track.glow}`,
                          }
                        : undefined
                    }
                  >
                    {/* Subtle vinyl highlight groove rings */}
                    <div className="pointer-events-none absolute inset-4 rounded-full border border-white/[0.07]" />
                    <div className="pointer-events-none absolute inset-8 rounded-full border border-white/[0.06]" />

                    {/* Center Colored Label */}
                    <div
                      className="relative flex h-[34%] w-[34%] items-center justify-center rounded-full shadow-inner transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: track.color }}
                    >
                      {isHovered && !isPlaying ? (
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 12 12"
                          fill="#09080f"
                          aria-hidden="true"
                          className="translate-x-[1px]"
                        >
                          <path d="M2.5 1.8L10 6L2.5 10.2V1.8Z" />
                        </svg>
                      ) : (
                        <>
                          <span className="font-display text-lg text-[#09080f] sm:text-xl">
                            {track.letter}
                          </span>
                          <span className="absolute h-2 w-2 rounded-full bg-[#09080f]/85" />
                        </>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Track Info */}
                <h2
                  className="font-display mt-4 max-w-full text-base tracking-wide uppercase transition-colors duration-200 sm:text-lg lg:text-xl"
                  style={{
                    color: isSelected || isHovered ? track.color : '#ffffff',
                  }}
                >
                  {track.title}
                </h2>
                <p className="mt-0.5 text-xs text-white/55 transition-colors group-hover:text-white/75">
                  {track.subtitle}
                </p>
                {track.metric && (
                  <p className="font-display mt-1 text-base tracking-wide text-[#fef08a]">
                    {track.metric}
                  </p>
                )}

                <div className="mt-2 h-6">
                  {isSelected ? (
                    <motion.span
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase"
                      style={{
                        borderColor: `${track.color}66`,
                        backgroundColor: `${track.color}1a`,
                        color: track.color,
                      }}
                    >
                      <MiniEqualizer active={isPlaying} color={track.color} />
                      <span>{isPlaying ? 'Playing · Pause' : 'Paused · Resume'}</span>
                    </motion.span>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase transition-all duration-200 ${
                        isHovered
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-1 opacity-0'
                      }`}
                      style={{
                        borderColor: `${track.color}55`,
                        backgroundColor: `${track.color}14`,
                        color: track.color,
                      }}
                    >
                      Spin ▶
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
      </section>

      {/* STUDIO STEM CONSOLE */}
      <StudioMixer />

      {/* CHART TELEMETRY & VIBE REACTIONS */}
      <PlatformReactions activeTrack={activeTrack} onPlayInBar={onPlayInBar} />

      <PageNextStep
        eyebrow="Next Chapter"
        title="OUR ICONIC MILESTONES"
        description="Explore stories across cinema, spirituality, and public life — from Salman Khan and Sadhguru to debut launches."
        ctaLabel="View Milestones"
        targetPage="milestone"
        onNavigate={onNavigate}
        accentColor="#4ade80"
      />
    </PageShell>
  );
}
