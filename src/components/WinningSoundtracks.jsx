import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WINNING_SOUNDTRACKS } from '../data/siteData';
import { BorderBeam } from './ui/magic-ui';
import { SpotlightCard, TiltedCard } from './ui/react-bits';
import { PillTabs, SectionHeader } from './ui/layout-primitives';

export default function WinningSoundtracks({ activeTrack, onPlayInBar }) {
  const [selectedId, setSelectedId] = useState(WINNING_SOUNDTRACKS[0].id);
  const current =
    WINNING_SOUNDTRACKS.find((item) => item.id === selectedId) ??
    WINNING_SOUNDTRACKS[0];
  const isPlaying = activeTrack?.id === current.trackId;

  return (
    <section>
      <SectionHeader
        primary="WINNING"
        accent="soundtracks"
        subtitle="Select an honoured film to inspect the award story and spin its flagship track."
        blurSubtitle
        className="mb-6"
      />

      {/* Film Selector Tabs */}
      <div className="mb-6">
        <PillTabs
          layoutId="winning-soundtrack-pill"
          variant="gold"
          value={selectedId}
          onChange={setSelectedId}
          items={WINNING_SOUNDTRACKS.map((item) => ({
            id: item.id,
            label: `${item.film} · ${item.year}`,
          }))}
        />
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
              {/* Album Poster + Peeking Vinyl Visual */}
              <div className="flex justify-center md:col-span-5 lg:col-span-4">
                <div className="relative flex w-full max-w-[290px] items-center justify-start pr-12">
                  {/* Peeking Spinning Vinyl Disc */}
                  <motion.div
                    animate={
                      isPlaying
                        ? { rotate: 360, x: 14 }
                        : { rotate: 16, x: 0 }
                    }
                    transition={
                      isPlaying
                        ? {
                            rotate: { repeat: Infinity, duration: 4, ease: 'linear' },
                            x: { type: 'spring', stiffness: 200, damping: 20 },
                          }
                        : { type: 'spring', stiffness: 180, damping: 20 }
                    }
                    className="vinyl-surface absolute right-0 z-0 flex h-32 w-32 items-center justify-center rounded-full border border-white/15 sm:h-36 sm:w-36"
                    style={{
                      boxShadow: `0 0 32px ${current.accent}40`,
                    }}
                  >
                    <div
                      className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border"
                      style={{
                        borderColor: current.accent,
                        backgroundColor: current.accent,
                      }}
                    >
                      {current.cover && (
                        <img
                          src={current.cover}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      )}
                      <span className="absolute h-2 w-2 rounded-full bg-[#09080f]" />
                    </div>
                  </motion.div>

                  {/* Official Album Poster Sleeve */}
                  <button
                    type="button"
                    onClick={() => onPlayInBar(current.trackId)}
                    aria-label={`${isPlaying ? 'Pause' : 'Play'} ${current.song}`}
                    className="group relative z-10 aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-[#09080f] shadow-[0_18px_40px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:scale-[1.02] focus:outline-none"
                    style={{
                      boxShadow: `0 18px 40px rgba(0,0,0,0.78), 0 0 28px ${current.accent}28`,
                    }}
                  >
                    <img
                      src={current.cover}
                      alt={`${current.film} — ${current.song} album poster`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06050a]/85 via-transparent to-transparent" />
                    <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between gap-2">
                      <span
                        className="rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest uppercase backdrop-blur-md"
                        style={{
                          borderColor: `${current.accent}66`,
                          backgroundColor: '#09080fcc',
                          color: current.accent,
                        }}
                      >
                        {current.film} &middot; {current.year}
                      </span>
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] text-[#09080f] shadow"
                        style={{ backgroundColor: current.accent }}
                      >
                        {isPlaying ? '❚❚' : '▶'}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Award & Track Story */}
              <div className="md:col-span-7 lg:col-span-8">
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

                <h3 className="font-display mt-4 text-2xl tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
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
