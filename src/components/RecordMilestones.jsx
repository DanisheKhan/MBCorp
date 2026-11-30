import { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { RECORD_MILESTONES } from '../data/siteData';
import { BorderBeam, NumberTicker } from './ui/magic-ui';
import { SpotlightCard } from './ui/react-bits';

export default function RecordMilestones() {
  const [celebrated, setCelebrated] = useState(false);

  const handleCelebrate = () => {
    setCelebrated(true);
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#ff1e8a', '#facc15', '#22d3ee', '#4ade80', '#a855f7'],
      });
    }
  };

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
              RECORD
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              books
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
            Two decades of chart dominance distilled into animated milestone
            gauges.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleCelebrate}
          className="cursor-pointer rounded-full border border-amber-400/50 bg-amber-400/15 px-5 py-2 text-xs font-extrabold tracking-wider text-amber-200 uppercase shadow-[0_0_24px_rgba(250,204,21,0.22)] transition hover:bg-amber-400/25"
        >
          {celebrated ? 'Honours Celebrated ✨' : 'Celebrate Legacy ✨'}
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {RECORD_MILESTONES.map((item, idx) => {
          const radius = 38;
          const circumference = 2 * Math.PI * radius;
          const targetOffset =
            circumference - (item.percent / 100) * circumference;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.02 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard
                spotlightColor={`${item.color}30`}
                className="relative flex h-full flex-col items-center p-6 text-center"
              >
                <BorderBeam
                  duration={10 + idx}
                  delay={idx * 1.5}
                  colorFrom={item.color}
                  colorTo="#facc15"
                />

                {/* SVG Animated Progress Ring */}
                <div className="relative flex h-28 w-28 items-center justify-center">
                  <svg
                    width="112"
                    height="112"
                    viewBox="0 0 100 100"
                    className="-rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="7"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke={item.color}
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: targetOffset }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{
                        duration: 1.15,
                        delay: idx * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </svg>
                  <div
                    className="font-display absolute text-2xl tracking-wide sm:text-3xl"
                    style={{ color: item.color }}
                  >
                    <NumberTicker
                      value={item.rawNumber ?? item.value}
                      decimals={item.decimals}
                      suffix={item.suffix}
                    />
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed font-semibold text-white/80 sm:text-sm">
                  {item.label}
                </p>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
