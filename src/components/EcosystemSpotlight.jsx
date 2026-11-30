import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ECOSYSTEM_PILLARS } from '../data/siteData';
import { BorderBeam } from './ui/magic-ui';
import { BlurText, SpotlightCard } from './ui/react-bits';

export default function EcosystemSpotlight() {
  const [activeTab, setActiveTab] = useState('academy');
  const current = ECOSYSTEM_PILLARS[activeTab];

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
              ECOSYSTEM
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              in motion
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-white/60 sm:text-base">
            <BlurText text="Zoom into how MB Music Academy trains creators while Live 101 books thousands of stages." />
          </p>
        </div>

        <div className="flex gap-2 rounded-full border border-white/12 bg-white/[0.03] p-1.5 backdrop-blur-md">
          {Object.values(ECOSYSTEM_PILLARS).map((pillar) => {
            const isSelected = activeTab === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveTab(pillar.id)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  isSelected ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="ecosystem-pillar-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#a855f7] to-[#22d3ee] shadow-[0_0_20px_rgba(168,85,247,0.45)]"
                  />
                )}
                <span className="relative z-10">{pillar.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <SpotlightCard
        spotlightColor={`${current.accent}2e`}
        className="relative p-6 sm:p-8"
      >
        <BorderBeam
          duration={11}
          colorFrom={current.accent}
          colorTo="#ff1e8a"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span
                  className="text-[11px] font-extrabold tracking-[0.2em] uppercase"
                  style={{ color: current.accent }}
                >
                  {current.eyebrow}
                </span>
                <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase sm:text-4xl">
                  {current.headline}
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-white/65">
                  {current.summary}
                </p>
              </div>

              {/* Animated Waveform Accent */}
              <div className="flex h-8 items-end gap-1" aria-hidden="true">
                {[0.5, 0.9, 0.65, 1, 0.7, 0.85, 0.45].map((h, idx) => (
                  <motion.span
                    key={idx}
                    animate={{ scaleY: [h * 0.4, h, h * 0.55, h * 0.4] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.2 + idx * 0.12,
                      ease: 'easeInOut',
                    }}
                    style={{
                      backgroundColor: current.accent,
                      transformOrigin: 'bottom',
                    }}
                    className="h-full w-1.5 rounded-full opacity-80"
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {current.cards.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  whileHover={{ y: -5, scale: 1.015 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.05] hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${current.accent}, transparent)`,
                    }}
                  />
                  <span
                    className="inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase"
                    style={{
                      borderColor: `${current.accent}45`,
                      color: current.accent,
                      backgroundColor: `${current.accent}15`,
                    }}
                  >
                    {card.badge}
                  </span>
                  <h4 className="font-display mt-3 text-xl tracking-wide text-white uppercase">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    {card.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </section>
  );
}
