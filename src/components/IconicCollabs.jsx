import { motion } from 'framer-motion';
import { ICONIC_COLLABS } from '../data/siteData';
import { InfiniteMovingCards } from './ui/aceternity-cards';
import { MiniEqualizer } from './ui/magic-ui';
import { SpotlightCard } from './ui/react-bits';

export default function IconicCollabs({ activeTrack, onPlayInBar }) {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
              ICONIC
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              collabs
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-white/60 sm:text-base">
            Vocalists and blockbusters behind Meet Bros&apos; biggest anthems.
            Hover to pause the reel or tap any card to hear the track.
          </p>
        </div>
      </motion.div>

      <InfiniteMovingCards
        items={ICONIC_COLLABS}
        renderItem={(collab) => {
          const isPlaying = activeTrack?.id === collab.trackId;
          return (
            <button
              type="button"
              onClick={() => onPlayInBar(collab.trackId)}
              className="group block w-full cursor-pointer text-left focus:outline-none"
            >
              <SpotlightCard
                spotlightColor={`${collab.accent}35`}
                className={`h-full rounded-2xl p-5 transition-all duration-300 group-hover:-translate-y-1 ${
                  isPlaying
                    ? 'border-[#ff1e8a]/70 shadow-[0_0_26px_rgba(255,30,138,0.28)]'
                    : 'hover:border-white/30'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="text-[10px] font-extrabold tracking-[0.2em] uppercase"
                      style={{ color: collab.accent }}
                    >
                      {collab.film}
                    </span>
                    <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase">
                      {collab.artist}
                    </h3>
                  </div>

                  {/* Mini Animated Equalizer / Play */}
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs transition ${
                      isPlaying
                        ? 'border-[#ff1e8a] bg-[#ff1e8a] text-white'
                        : 'border-white/15 bg-white/[0.05] text-white/80 group-hover:border-white/40 group-hover:text-white'
                    }`}
                  >
                    {isPlaying ? '♪' : '▶'}
                  </div>
                </div>

                <p className="mt-3 text-sm font-semibold text-white/85">
                  {collab.track}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-display text-sm tracking-wide text-[#fef08a]">
                    {collab.metric}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-white/50 group-hover:text-white/85">
                    {isPlaying && <MiniEqualizer active color={collab.accent} />}
                    <span>{isPlaying ? 'Playing in Bar' : 'Spin Track →'}</span>
                  </span>
                </div>
              </SpotlightCard>
            </button>
          );
        }}
      />
    </section>
  );
}
