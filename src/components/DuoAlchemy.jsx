import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DUO_ALCHEMY_PROFILES } from '../data/siteData';
import { BorderBeam } from './ui/magic-ui';
import { ShinyText, SpotlightCard } from './ui/react-bits';
import { PillTabs, SectionHeader } from './ui/layout-primitives';

export default function DuoAlchemy() {
  const [activeId, setActiveId] = useState(DUO_ALCHEMY_PROFILES[0].id);
  const current =
    DUO_ALCHEMY_PROFILES.find((item) => item.id === activeId) ??
    DUO_ALCHEMY_PROFILES[0];

  return (
    <section>
      <SectionHeader
        primary="DUO"
        accent="alchemy"
        subtitle="Toggle between Manmeet, Harmeet, and the combined jodi to inspect their studio roles and sonic DNA."
        blurSubtitle
        action={
          <PillTabs
            layoutId="duo-alchemy-pill"
            value={activeId}
            onChange={setActiveId}
            items={DUO_ALCHEMY_PROFILES.map((p) => ({ id: p.id, label: p.tab }))}
          />
        }
      />

      <SpotlightCard
        spotlightColor={`${current.accent}30`}
        className="relative p-6 sm:p-8"
      >
        <BorderBeam
          duration={9}
          colorFrom={current.accent}
          colorTo="#22d3ee"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-8 lg:grid-cols-12"
          >
            {/* Left Narrative + Studio Gear */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase">
                  <ShinyText>{current.badge}</ShinyText>
                </span>
                <h3 className="font-display mt-4 text-3xl tracking-wide text-white uppercase sm:text-4xl">
                  {current.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                  {current.summary}
                </p>
              </div>

              <div className="mt-6">
                <div className="text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase">
                  Signature Studio Toolkit
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.gear.map((item, idx) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ y: -2, scale: 1.05 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
                    >
                      ✦ {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Animated Craft Meters */}
            <div className="flex flex-col justify-center space-y-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6 lg:col-span-6">
              {current.meters.map((meter, idx) => (
                <div key={meter.label}>
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold tracking-wider uppercase">
                    <span className="text-white/80">{meter.label}</span>
                    <span className="font-display text-base text-white">
                      {meter.value}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${meter.value}%` }}
                      transition={{
                        duration: 0.8,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${meter.color}, #ffffff)`,
                        boxShadow: `0 0 14px ${meter.color}88`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </section>
  );
}
