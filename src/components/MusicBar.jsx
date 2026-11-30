import { motion, AnimatePresence } from 'framer-motion';

export default function MusicBar({ track, onClose }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <AnimatePresence>
        {track && (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="pointer-events-auto flex w-full max-w-2xl items-center justify-between gap-3 rounded-full border border-white/25 bg-gradient-to-r from-[#ff1e8a]/90 via-[#d946ef]/85 to-[#7c3aed]/90 px-4 py-2.5 shadow-[0_14px_45px_rgba(255,30,138,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-2xl sm:px-5"
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* Mac dock indicator dots */}
              <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#bef264]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
              </div>

              {/* Spinning mini vinyl disc */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#0b0a12]"
              >
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: track.color }}
                />
                <span className="absolute h-1.5 w-1.5 rounded-full bg-[#09080f]" />
              </motion.div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-bold text-white sm:text-base">
                    {track.displayTitle}
                  </p>
                  {/* Animated live equalizer bars */}
                  <div className="hidden items-end gap-0.5 pb-0.5 sm:flex" aria-hidden="true">
                    {[0, 0.2, 0.4].map((delay, idx) => (
                      <motion.span
                        key={idx}
                        animate={{ height: ['4px', '14px', '6px', '12px', '4px'] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.9,
                          delay,
                          ease: 'easeInOut',
                        }}
                        className="w-0.5 rounded-full bg-[#bef264]"
                      />
                    ))}
                  </div>
                </div>
                <p className="truncate text-xs text-white/85">
                  Now playing &middot; Meet Bros
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={track.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#09080f] shadow-sm transition-transform duration-200 hover:scale-105 sm:px-4 sm:text-sm"
              >
                <span>Open on YouTube</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 2.5H9.5V8.5M9.5 2.5L2.5 9.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Stop track"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/20 text-white/80 transition hover:bg-black/40 hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
