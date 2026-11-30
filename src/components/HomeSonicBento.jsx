import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LIVE_SETLIST_CUES,
  SONIC_ORBIT_INNER,
  SONIC_ORBIT_OUTER,
} from '../data/siteData';
import {
  AnimatedList,
  AnimatedListItem,
  BorderBeam,
  Dock,
  DockIcon,
  NumberTicker,
  OrbitingCircles,
} from './ui/magic-ui';
import { ShinyText, SpotlightCard } from './ui/react-bits';

const CRATE_DOCK_ITEMS = [
  { label: 'Top Hits', short: 'TOP', color: '#ff1e8a' },
  { label: 'Party & Dance', short: 'CLUB', color: '#facc15' },
  { label: 'Item Numbers', short: 'BOL', color: '#22d3ee' },
  { label: 'Indie', short: 'IND', color: '#a855f7' },
  { label: 'Sequels & Remixes', short: 'MIX', color: '#bef264' },
];

export default function HomeSonicBento({
  activeTrack,
  onPlayInBar,
  onOpenCrateCategory,
}) {
  const [shuffleIdx, setShuffleIdx] = useState(0);

  const handleRandomHit = () => {
    const nextIdx = (shuffleIdx + 1) % LIVE_SETLIST_CUES.length;
    setShuffleIdx(nextIdx);
    onPlayInBar(LIVE_SETLIST_CUES[nextIdx].trackId);
  };

  return (
    <section className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8">
      {/* Header */}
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
              THE
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              sound
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
            Inside the Meet Bros sonic engine—orbiting genres, live concert
            cues, and instant crate launches.
          </p>
        </div>

        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-semibold tracking-wider uppercase">
          <ShinyText>Interactive Audio Deck</ShinyText>
        </span>
      </motion.div>

      {/* Magic UI Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Card 1: OrbitingCircles Sonic Core */}
        <SpotlightCard
          spotlightColor="rgba(255, 30, 138, 0.2)"
          className="relative min-h-[340px] p-6 lg:col-span-7"
        >
          <BorderBeam duration={9} colorFrom="#ff1e8a" colorTo="#22d3ee" />

          <div className="relative z-20 flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#ff85c0] uppercase">
                Sonic DNA Orbit
              </span>
              <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase sm:text-3xl">
                WHERE DHOL MEETS 808
              </h3>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleRandomHit}
              className="cursor-pointer rounded-full border border-[#ff1e8a]/50 bg-[#ff1e8a]/15 px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(255,30,138,0.28)] transition hover:bg-[#ff1e8a]/30"
            >
              Spin Next Hit ▶
            </motion.button>
          </div>

          {/* Concentric Orbit Stage */}
          <div className="relative mt-4 flex h-[280px] items-center justify-center overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-40 w-40 rounded-full bg-gradient-to-tr from-[#ff1e8a]/25 via-[#a855f7]/20 to-[#22d3ee]/20 blur-2xl"
            />

            <OrbitingCircles items={SONIC_ORBIT_OUTER} radius={112} duration={26} />
            <OrbitingCircles
              items={SONIC_ORBIT_INNER}
              radius={70}
              duration={18}
              reverse
            />

            {/* Central Spinning Vinyl Hub */}
            <motion.button
              type="button"
              onClick={handleRandomHit}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
              aria-label="Spin random Meet Bros hit"
              className="vinyl-surface relative z-20 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/25"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#ff1e8a] to-[#a855f7] font-display text-[10px] tracking-wider text-white">
                MB
              </span>
            </motion.button>
          </div>
        </SpotlightCard>

        {/* Card 2: AnimatedList Live Setlist Deck */}
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.2)"
          className="relative flex flex-col justify-between p-6 lg:col-span-5"
        >
          <BorderBeam
            duration={11}
            delay={2}
            colorFrom="#22d3ee"
            colorTo="#a855f7"
          />
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#67e8f9] uppercase">
                  Live Setlist Cues
                </span>
                <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase">
                  TAP TO DROP IN BAR
                </h3>
              </div>
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80]" />
            </div>

            <AnimatedList>
              {LIVE_SETLIST_CUES.map((cue) => {
                const isActive = activeTrack?.id === cue.trackId;
                return (
                  <AnimatedListItem key={cue.id}>
                    <button
                      type="button"
                      onClick={() => onPlayInBar(cue.trackId)}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                        isActive
                          ? 'border-[#ff1e8a]/65 bg-[#ff1e8a]/12 shadow-[0_0_24px_rgba(255,30,138,0.2)]'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div
                          className="text-[10px] font-extrabold tracking-[0.18em] uppercase"
                          style={{ color: cue.color }}
                        >
                          {cue.slot}
                        </div>
                        <div className="truncate text-sm font-bold text-white">
                          {cue.title}
                        </div>
                        <div className="truncate text-xs text-white/50">
                          {cue.note}
                        </div>
                      </div>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs transition ${
                          isActive
                            ? 'border-[#ff1e8a] bg-[#ff1e8a] text-white'
                            : 'border-white/15 bg-white/[0.05] text-white/75 group-hover:border-white/40 group-hover:text-white'
                        }`}
                      >
                        {isActive ? '♪' : '▶'}
                      </span>
                    </button>
                  </AnimatedListItem>
                );
              })}
            </AnimatedList>
          </div>
        </SpotlightCard>

        {/* Card 3: NumberTicker Velocity Metrics */}
        <SpotlightCard
          spotlightColor="rgba(250, 204, 21, 0.18)"
          className="relative flex flex-col justify-between p-6 lg:col-span-5"
        >
          <BorderBeam
            duration={10}
            delay={4}
            colorFrom="#facc15"
            colorTo="#4ade80"
          />
          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#fef08a] uppercase">
              Streaming Velocity
            </span>
            <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase">
              NUMBERS THAT ECHO
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="font-display text-2xl text-[#4ade80] sm:text-3xl">
                <NumberTicker value={2.8} decimals={1} suffix="B+" />
              </div>
              <div className="mt-1 text-[11px] text-white/55">Total Views</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="font-display text-2xl text-[#22d3ee] sm:text-3xl">
                <NumberTicker value={60} suffix="+" />
              </div>
              <div className="mt-1 text-[11px] text-white/55">Film Albums</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="font-display text-2xl text-[#ff4da6] sm:text-3xl">
                <NumberTicker value={128} />
              </div>
              <div className="mt-1 text-[11px] text-white/55">Sweet BPM</div>
            </div>
          </div>

          {/* Animated decorative audio pulse wave */}
          <div className="mt-6 flex h-8 items-end gap-1" aria-hidden="true">
            {[0.4, 0.85, 0.6, 1, 0.72, 0.5, 0.92, 0.68, 0.45, 0.88, 0.62, 0.95, 0.55, 0.78].map(
              (base, idx) => (
                <motion.span
                  key={idx}
                  animate={{ scaleY: [base * 0.45, base, base * 0.55, base * 0.9, base * 0.45] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.1 + (idx % 4) * 0.22,
                    ease: 'easeInOut',
                  }}
                  style={{
                    transformOrigin: 'bottom',
                    background:
                      idx % 3 === 0
                        ? '#ff1e8a'
                        : idx % 3 === 1
                          ? '#22d3ee'
                          : '#bef264',
                  }}
                  className="h-full flex-1 rounded-full opacity-75"
                />
              ),
            )}
          </div>
        </SpotlightCard>

        {/* Card 4: Magic UI Magnifying Crate Dock */}
        <SpotlightCard
          spotlightColor="rgba(168, 85, 247, 0.22)"
          className="relative flex flex-col justify-between p-6 lg:col-span-7"
        >
          <BorderBeam
            duration={9}
            delay={1}
            colorFrom="#a855f7"
            colorTo="#ff1e8a"
          />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#d8b4fe] uppercase">
                Crate Quick-Launch Dock
              </span>
              <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase sm:text-3xl">
                JUMP STRAIGHT TO ANY MOOD
              </h3>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-white/60 sm:text-sm">
                Hover to magnify a genre shelf or tap any icon to open The Crate
                pre-filtered to that vibe.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <Dock>
              {(mouseX) =>
                CRATE_DOCK_ITEMS.map((item) => (
                  <DockIcon
                    key={item.label}
                    mouseX={mouseX}
                    label={item.label}
                    accentColor={item.color}
                    onClick={() => onOpenCrateCategory(item.label)}
                  >
                    <span
                      className="font-display text-xs tracking-wider"
                      style={{ color: item.color }}
                    >
                      {item.short}
                    </span>
                  </DockIcon>
                ))
              }
            </Dock>

            <motion.button
              type="button"
              whileHover={{ x: 4 }}
              onClick={() => onOpenCrateCategory('Top Hits')}
              className="cursor-pointer text-xs font-bold tracking-widest text-white/75 uppercase transition hover:text-[#ff4da6]"
            >
              Browse All 25 Vinyls &rarr;
            </motion.button>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
