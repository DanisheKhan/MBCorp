import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FAN_REACTIONS,
  MOOD_PLAYLISTS,
  PLATFORM_TELEMETRY,
} from '../data/siteData';
import { BorderBeam, NumberTicker } from './ui/magic-ui';
import { SpotlightCard } from './ui/react-bits';
import { SectionHeader } from './ui/layout-primitives';

export default function PlatformReactions({ activeTrack, onPlayInBar }) {
  const burstSeqRef = useRef(0);
  const [counts, setCounts] = useState(() =>
    Object.fromEntries(FAN_REACTIONS.map((r) => [r.id, r.initialCount])),
  );
  const [bursts, setBursts] = useState([]);

  const handleReact = (reaction) => {
    setCounts((prev) => ({
      ...prev,
      [reaction.id]: (prev[reaction.id] ?? reaction.initialCount) + 1,
    }));

    burstSeqRef.current += 1;
    const burstId = `${reaction.id}-${burstSeqRef.current}`;
    setBursts((prev) => [...prev.slice(-8), { id: burstId, reaction }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== burstId));
    }, 950);
  };

  return (
    <section>
      <SectionHeader
        primary="CHART"
        accent="telemetry"
        subtitle="Streaming momentum across global platforms, instant mood mixes, and live listener energy."
        blurSubtitle
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Platform Streaming Telemetry */}
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.2)"
          className="relative p-6 sm:p-7 lg:col-span-6"
        >
          <BorderBeam duration={10} colorFrom="#22d3ee" colorTo="#ff1e8a" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#67e8f9] uppercase">
                Platform Reach
              </span>
              <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase">
                STREAMING DOMINANCE
              </h3>
            </div>
            <div className="shrink-0 sm:text-right">
              <div className="font-display text-3xl text-[#4ade80]">
                <NumberTicker value={3.5} decimals={1} suffix="B+" />
              </div>
              <div className="text-[10px] tracking-widest text-white/50 uppercase">
                Cross-Platform
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {PLATFORM_TELEMETRY.map((item, idx) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-white/85">{item.name}</span>
                  <span
                    className="font-display text-sm tracking-wide"
                    style={{ color: item.color }}
                  >
                    {item.metric}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.share}%` }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.9,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${item.color}, #ffffff)`,
                      boxShadow: `0 0 12px ${item.color}66`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {/* Right: Curated Mood Mixes + Fan Vibe Pulse */}
        <SpotlightCard
          spotlightColor="rgba(255, 30, 138, 0.22)"
          className="relative flex flex-col justify-between p-6 sm:p-7 lg:col-span-6"
        >
          <BorderBeam
            duration={11}
            delay={3}
            colorFrom="#ff1e8a"
            colorTo="#a855f7"
          />

          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#ff85c0] uppercase">
              Curated Mood Mixes
            </span>
            <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase">
              PICK A VIBE, DROP THE BEAT
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {MOOD_PLAYLISTS.map((mood) => {
                const isPlaying = activeTrack?.id === mood.trackId;
                return (
                  <motion.button
                    key={mood.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onPlayInBar(mood.trackId)}
                    className={`group flex min-w-0 cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                      isPlaying
                        ? 'border-[#ff1e8a] bg-[#ff1e8a]/15 shadow-[0_0_22px_rgba(255,30,138,0.28)]'
                        : 'border-white/12 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: mood.accent,
                          boxShadow: `0 0 10px ${mood.accent}`,
                        }}
                      />
                      <h4 className="font-display mt-2.5 text-base leading-tight tracking-wide text-white uppercase sm:text-lg">
                        {mood.title}
                      </h4>
                      <p className="mt-1 text-[11px] text-white/55">{mood.vibe}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="truncate text-white/45">{mood.trackCount}</span>
                      <span className="shrink-0" style={{ color: mood.accent }}>
                        {isPlaying ? '♪ Live' : 'Play ▶'}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Fan Reaction Pulse */}
          <div className="relative mt-6 border-t border-white/10 pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-[0.18em] text-white/55 uppercase">
                Live Fan Vibe Pulse
              </span>
              <span className="text-[11px] text-white/45">
                Tap to boost the crowd energy
              </span>
            </div>

            <div className="relative grid grid-cols-2 gap-2.5">
              {FAN_REACTIONS.map((reaction) => (
                <motion.button
                  key={reaction.id}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleReact(reaction)}
                  className="relative flex min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5 transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-base" aria-hidden="true">
                      {reaction.emoji}
                    </span>
                    <span className="truncate text-xs font-bold text-white">
                      {reaction.label}
                    </span>
                  </div>
                  <span
                    className="font-display shrink-0 text-sm tabular-nums"
                    style={{ color: reaction.color }}
                  >
                    {(counts[reaction.id] ?? reaction.initialCount).toLocaleString()}
                  </span>
                </motion.button>
              ))}

              {/* Floating Reaction Burst Particles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-8 flex justify-around"
              >
                <AnimatePresence>
                  {bursts.map((burst) => (
                    <motion.span
                      key={burst.id}
                      initial={{ opacity: 0.95, y: 12, scale: 0.8 }}
                      animate={{ opacity: 0, y: -34, scale: 1.35 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className="text-lg font-bold"
                    >
                      {burst.reaction.emoji}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
