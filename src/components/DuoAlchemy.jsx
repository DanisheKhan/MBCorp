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
        primary="CREATIVE"
        accent="roles"
        subtitle="Explore how Manmeet Singh, Harmeet Singh, and their combined partnership shape Meet Bros' compositions and production."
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
        spotlightColor={`${current.accent}28`}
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
            className="grid items-stretch gap-8 lg:grid-cols-12"
          >
            {/* Left Formal Role Overview + Studio Focus */}
            <div className="flex flex-col justify-between lg:col-span-5">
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

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="text-[11px] font-bold tracking-[0.18em] text-white/45 uppercase">
                  Core Studio Disciplines
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.gear.map((item, idx) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.22, delay: idx * 0.04 }}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-white/85"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Structured Responsibilities & Musical Focus */}
            <div className="grid grid-cols-1 gap-3.5 lg:col-span-7">
              {current.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.05]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-display flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs"
                        style={{
                          borderColor: `${current.accent}55`,
                          backgroundColor: `${current.accent}18`,
                          color: current.accent,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <h4 className="font-display text-lg tracking-wide text-white uppercase sm:text-xl">
                        {pillar.title}
                      </h4>
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] text-white/65 uppercase">
                      {pillar.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/65 sm:pl-10 sm:text-sm">
                    {pillar.detail}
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
