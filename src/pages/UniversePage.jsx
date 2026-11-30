import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ECOSYSTEM_FLYWHEEL,
  UNIVERSE_VENTURES,
  VENTURE_SPOTLIGHT_DETAILS,
} from '../data/siteData';
import { MBCorpEmblem, VentureLogo } from '../components/VentureLogos';

gsap.registerPlugin(ScrollTrigger);

export default function UniversePage() {
  const pageRef = useRef(null);
  const [selectedVentureId, setSelectedVentureId] = useState(
    UNIVERSE_VENTURES[0].id,
  );

  const activeVenture =
    UNIVERSE_VENTURES.find((v) => v.id === selectedVentureId) ||
    UNIVERSE_VENTURES[0];
  const spotlight = VENTURE_SPOTLIGHT_DETAILS[activeVenture.id];

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from('.flywheel-step', {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.flywheel-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="mx-auto max-w-6xl space-y-20 px-4 pt-12 pb-8 sm:px-6 sm:pt-16 lg:px-8"
    >
      <div>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-baseline gap-3">
            <h1 className="font-display text-5xl tracking-wide text-white uppercase sm:text-6xl">
              THE
            </h1>
            <span className="font-serif-accent text-5xl text-[#ff3b9a] sm:text-6xl">
              universe
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-base text-white/65 sm:text-lg">
            More than a music duo. Everything flows from one parent: MB Corp.
          </p>
        </motion.div>

        {/* Parent Hub Card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mx-auto mt-10 max-w-md"
        >
          <div className="relative rounded-3xl border border-[#ff1e8a]/45 bg-[#0d0a16]/90 p-6 text-center shadow-[0_0_50px_rgba(255,30,138,0.16)] backdrop-blur-md">
            <div className="flex items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] py-6">
              <MBCorpEmblem />
            </div>
            <h2 className="font-display mt-5 text-3xl tracking-wide text-white uppercase">
              MB CORP
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
              The parent universe: a group of companies in music and entertainment,
              bridging artistic mastery with global business infrastructure.
            </p>
          </div>
        </motion.div>

        {/* Desktop Org-Chart Tree Connectors */}
        <div className="hidden lg:block" aria-hidden="true">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            style={{ originY: 0 }}
            className="mx-auto h-8 w-[2px] bg-gradient-to-b from-[#ff1e8a] to-[#a855f7]"
          />
          <div className="relative mx-auto w-[calc(80%+13px)]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              style={{
                background:
                  'linear-gradient(90deg, #ff1e8a 0%, #60a5fa 26%, #a855f7 50%, #f59e0b 75%, #22d3ee 100%)',
              }}
              className="h-[2px] w-full"
            />
          </div>
        </div>

        {/* 5 Venture Columns (clickable to inspect in Spotlight below) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-5 lg:gap-4">
          {UNIVERSE_VENTURES.map((venture, idx) => {
            const isSelected = venture.id === selectedVentureId;

            return (
              <motion.div
                key={venture.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
                className="flex flex-col items-center"
              >
                {/* Desktop vertical branch stem with animated signal pulse */}
                <div
                  className="relative hidden h-5 w-[2px] overflow-hidden lg:block"
                  style={{ backgroundColor: `${venture.accentColor}55` }}
                  aria-hidden="true"
                >
                  <motion.span
                    animate={{ y: [-4, 22], opacity: [0, 1, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.8,
                      delay: idx * 0.28,
                      ease: 'easeInOut',
                    }}
                    style={{ backgroundColor: venture.accentColor }}
                    className="absolute inset-x-0 h-2 w-full rounded-full shadow-[0_0_8px_currentColor]"
                  />
                </div>

                {/* Numbered Circular Node */}
                <div
                  className={`mb-4 flex h-7 w-7 items-center justify-center rounded-full border bg-[#09080f] text-xs font-bold ${venture.nodeGlow}`}
                >
                  {venture.number}
                </div>

                {/* Venture Card */}
                <motion.button
                  type="button"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedVentureId(venture.id)}
                  style={
                    isSelected
                      ? {
                          borderColor: venture.accentColor,
                          boxShadow: `0 0 32px ${venture.accentColor}35`,
                        }
                      : undefined
                  }
                  className={`group flex h-full w-full cursor-pointer flex-col rounded-2xl border border-white/12 bg-white/[0.025] p-5 text-center backdrop-blur-sm transition-all duration-300 ${venture.borderClass}`}
                >
                  <div className="flex w-full items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] py-5 transition-colors group-hover:border-white/25">
                    <VentureLogo id={venture.id} />
                  </div>

                  <h3 className="font-display mt-5 text-xl leading-tight tracking-wide text-white uppercase">
                    {venture.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-white/60">
                    {venture.description}
                  </p>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* INTERACTIVE VENTURE SPOTLIGHT */}
      <section>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
              VENTURE
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              spotlight
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {UNIVERSE_VENTURES.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVentureId(v.id)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                  v.id === selectedVentureId
                    ? 'bg-white text-[#09080f]'
                    : 'border border-white/15 bg-white/[0.04] text-white/70 hover:text-white'
                }`}
              >
                {v.number}. {v.title}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeVenture.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: activeVenture.accentColor }}
            />

            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-6">
                <div className="flex items-center gap-3">
                  <span
                    className="rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-widest uppercase"
                    style={{
                      borderColor: `${activeVenture.accentColor}60`,
                      color: activeVenture.accentColor,
                      backgroundColor: `${activeVenture.accentColor}18`,
                    }}
                  >
                    {spotlight.tagline}
                  </span>
                  <span className="text-xs font-bold text-white/70">
                    {spotlight.stat}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-3xl tracking-wide text-white uppercase sm:text-4xl">
                  {activeVenture.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                  {activeVenture.description}
                </p>
              </div>

              <div className="space-y-3 md:col-span-6">
                {spotlight.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white/85"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: activeVenture.accentColor }}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ECOSYSTEM FLYWHEEL */}
      <section>
        <div className="mb-8 flex items-baseline gap-3">
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            ECOSYSTEM
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            flow
          </span>
        </div>

        <div className="flywheel-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_FLYWHEEL.map((node) => (
            <div
              key={node.step}
              className="flywheel-step rounded-2xl border border-white/12 bg-white/[0.025] p-6 backdrop-blur-sm transition-colors hover:border-white/30"
            >
              <span
                className="font-display text-4xl opacity-80"
                style={{ color: node.accent }}
              >
                {node.step}
              </span>
              <h3 className="font-display mt-3 text-xl tracking-wide text-white uppercase">
                {node.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/60 sm:text-sm">
                {node.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
