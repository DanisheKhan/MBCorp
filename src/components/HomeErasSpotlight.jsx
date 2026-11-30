import { motion } from 'framer-motion';
import { ICONIC_ERAS } from '../data/siteData';
import { AnimatedTooltip, FocusCards } from './ui/aceternity-cards';
import { SpotlightCard } from './ui/react-bits';
import { SectionHeader } from './ui/layout-primitives';

export default function HomeErasSpotlight({ activeTrack, onPlayInBar }) {
  return (
    <section className="mx-auto mt-28 max-w-6xl px-4 sm:mt-36 sm:px-6 lg:px-8">
      <SectionHeader
        primary="ICONIC"
        accent="eras"
        subtitle="Hover an era to spotlight the sound, inspect featured voices, and drop the flagship anthem."
        blurSubtitle
      />

      <FocusCards
        items={ICONIC_ERAS}
        renderCard={(era, { isFocused, index }) => {
          const isPlaying = activeTrack?.id === era.trackId;
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="h-full"
            >
              <SpotlightCard
                spotlightColor={`${era.accent}33`}
                className={`flex h-full flex-col justify-between bg-gradient-to-b ${era.gradient} p-6 ${
                  isFocused ? 'border-white/35 shadow-[0_20px_50px_rgba(0,0,0,0.75)]' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-display text-3xl tracking-wide"
                      style={{ color: era.accent }}
                    >
                      {era.era}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-white/70 uppercase">
                      {era.tag}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl tracking-wide text-white uppercase">
                    {era.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                    {era.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                  {/* Aceternity UI AnimatedTooltip Collaborators */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold tracking-[0.16em] text-white/45 uppercase">
                      Featured Voices
                    </span>
                    <AnimatedTooltip
                      items={era.collaborators}
                      onSelect={() => onPlayInBar(era.trackId)}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onPlayInBar(era.trackId)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      isPlaying
                        ? 'border-[#ff1e8a] bg-[#ff1e8a]/20 text-white'
                        : 'border-white/15 bg-white/[0.04] text-white/85 hover:border-white/35 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="truncate">{era.leadTrack}</span>
                    <span className="shrink-0 pl-2" style={{ color: era.accent }}>
                      {isPlaying ? '♪ Playing' : 'Play ▶'}
                    </span>
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        }}
      />
    </section>
  );
}
