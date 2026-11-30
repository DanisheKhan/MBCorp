import { motion, AnimatePresence } from 'framer-motion';
import { CRATE_CATEGORIES, CRATE_TRACKS } from '../data/siteData';
import StudioMixer from '../components/StudioMixer';
import PlatformReactions from '../components/PlatformReactions';
import { MiniEqualizer } from '../components/ui/magic-ui';

export default function MusicPage({
  activeTrack,
  onSelectTrack,
  activeCategory = 'Top Hits',
  onSelectCategory,
  onPlayInBar,
}) {
  const tracks = CRATE_TRACKS[activeCategory] || CRATE_TRACKS['Top Hits'];
  const setActiveCategory = (category) => onSelectCategory?.(category);

  const handleVinylTap = (track) => {
    if (activeTrack && activeTrack.id === track.id) {
      window.open(track.youtubeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onSelectTrack(track);
  };

  return (
    <div className="pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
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
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => handleVinylTap(track)}
                className="group relative flex cursor-pointer flex-col items-center rounded-3xl border border-transparent p-3 text-center transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.03] hover:shadow-[0_14px_38px_rgba(0,0,0,0.55)] focus:outline-none"
              >
                {/* Vinyl Disc Container */}
                <div className="relative w-full max-w-[180px] p-1.5">
                  {/* Hover or Active ambient aura */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-full blur-xl transition-opacity duration-300 ${
                      isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-65'
                    }`}
                    style={{ backgroundColor: track.glow }}
                  />

                  <motion.div
                    whileHover={!isPlaying ? { scale: 1.05, rotate: 18 } : { scale: 1.03 }}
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
                    {/* Subtle vinyl highlight groove rings */}
                    <div className="pointer-events-none absolute inset-4 rounded-full border border-white/[0.06]" />
                    <div className="pointer-events-none absolute inset-8 rounded-full border border-white/[0.05]" />

                    {/* Center Colored Label */}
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
                  {isPlaying ? (
                    <motion.span
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#ff85c0] uppercase"
                    >
                      <MiniEqualizer active color={track.color} />
                      <span>Tap again → YouTube ↗</span>
                    </motion.span>
                  ) : (
                    <span className="inline-block text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      Tap to spin ▶
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
      </div>

      {/* STUDIO STEM CONSOLE */}
      <StudioMixer />

      {/* CHART TELEMETRY & VIBE REACTIONS */}
      <PlatformReactions activeTrack={activeTrack} onPlayInBar={onPlayInBar} />
    </div>
  );
}
