import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WINNING_SOUNDTRACKS } from '../data/siteData';
import { BorderBeam } from './ui/magic-ui';
import { BlurText, SpotlightCard, TiltedCard } from './ui/react-bits';

export default function WinningSoundtracks({ activeTrack, onPlayInBar }) {
  const [selectedId, setSelectedId] = useState(WINNING_SOUNDTRACKS[0].id);
  const current =
    WINNING_SOUNDTRACKS.find((item) => item.id === selectedId) ??
    WINNING_SOUNDTRACKS[0];
  const isPlaying = activeTrack?.id === current.trackId;

  return (
    <section className="mt-20">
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
              WINNING
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              soundtracks
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
            <BlurText text="Select an honoured film to inspect the award story and spin its flagship track." />
          </p>
        </div>
      </motion.div>

      {/* Film Selector Tabs */}
      <div className="mb-6 flex flex-wrap gap-2.5">
        {WINNING_SOUNDTRACKS.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                isSelected
                  ? 'text-[#09080f]'
                  : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="winning-soundtrack-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#facc15] shadow-[0_0_24px_rgba(250,204,21,0.38)]"
                />
              )}
              <span className="relative z-10">
                {item.film} &middot; {item.year}
              </span>
            </button>
          );
        })}
      </div>

      <TiltedCard maxTilt={3.5}>
        <SpotlightCard
          spotlightColor={`${current.accent}2e`}
          className="relative p-6 sm:p-8"
        >
          <BorderBeam
            duration={10}
            colorFrom={current.accent}
            colorTo="#facc15"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid items-center gap-8 md:grid-cols-12"
            >
              {/* Vinyl Sleeve Visual */}
              <div className="flex justify-center md:col-span-4">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <motion.div
                    animate={isPlaying ? { rotate: 360 } : { rotate: 18 }}
                    transition={
                      isPlaying
                        ? { repeat: Infinity, duration: 4, ease: 'linear' }
                        : { type: 'spring', stiffness: 180, damping: 20 }
                    }
                    className="vinyl-surface flex h-40 w-40 items-center justify-center rounded-full border border-white/15"
                    style={{
                      boxShadow: `0 0 38px ${current.accent}45`,
                    }}
                  >
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full font-display text-lg text-[#09080f]"
                      style={{ backgroundColor: current.accent }}
                    >
                      {current.year}
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Award & Track Story */}
              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full border px-3 py-1 text-[10px] font-extrabold tracking-[0.18em] uppercase"
                    style={{
                      borderColor: `${current.accent}55`,
                      color: current.accent,
                      backgroundColor: `${current.accent}18`,
                    }}
                  >
                    {current.award}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-bold tracking-widest text-amber-200 uppercase">
                    {current.views}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-3xl tracking-wide text-white uppercase sm:text-5xl">
                  {current.song}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
                  {current.film} &middot; {current.year}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                  {current.note}
                </p>

                <div className="mt-6">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onPlayInBar(current.trackId)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-xs font-extrabold tracking-wider text-[#09080f] uppercase shadow-lg transition"
                    style={{ backgroundColor: current.accent }}
                  >
                    <span>
                      {isPlaying ? '♪ Playing in Music Bar' : 'Spin Soundtrack ▶'}
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </TiltedCard>
    </section>
  );
}
