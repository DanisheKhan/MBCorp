import { ICONIC_COLLABS } from '../data/siteData';
import { InfiniteMovingCards } from './ui/aceternity-cards';
import { MiniEqualizer } from './ui/magic-ui';
import { SpotlightCard } from './ui/react-bits';
import { SectionHeader } from './ui/layout-primitives';

export default function IconicCollabs({ activeTrack, onPlayInBar }) {
  return (
    <section>
      <SectionHeader
        primary="ICONIC"
        accent="collabs"
        subtitle="Vocalists and blockbusters behind Meet Bros' biggest anthems. Hover to pause the reel or tap any card to hear the track."
      />

      <InfiniteMovingCards
        items={ICONIC_COLLABS}
        renderItem={(collab) => {
          const isPlaying = activeTrack?.id === collab.trackId;
          return (
            <button
              type="button"
              onClick={() => onPlayInBar(collab.trackId)}
              className="group flex h-full w-full cursor-pointer flex-col text-left focus:outline-none"
            >
              <SpotlightCard
                spotlightColor={`${collab.accent}35`}
                className={`flex h-full w-full flex-col justify-between rounded-2xl p-5 transition-all duration-300 group-hover:-translate-y-1 ${
                  isPlaying
                    ? 'border-[#ff1e8a]/70 shadow-[0_0_26px_rgba(255,30,138,0.28)]'
                    : 'hover:border-white/30'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <span
                        className="block truncate text-[10px] font-extrabold tracking-[0.2em] uppercase"
                        style={{ color: collab.accent }}
                      >
                        {collab.film}
                      </span>
                      <h3
                        title={collab.artist}
                        className="font-display mt-1 truncate text-xl tracking-wide text-white uppercase sm:text-2xl"
                      >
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

                  <p className="mt-3 line-clamp-1 text-sm font-semibold text-white/85">
                    {collab.track}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="font-display truncate text-sm tracking-wide text-[#fef08a]">
                    {collab.metric}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold text-white/50 group-hover:text-white/85">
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
