import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { PLATFORM_REACTIONS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function PlatformReactions() {
  const sectionRef = useRef(null);
  const barRef = useRef(null);
  const burstSeqRef = useRef(0);

  const [reactionCounts, setReactionCounts] = useState(() =>
    Object.fromEntries(
      PLATFORM_REACTIONS.map((p) => [p.id, p.initialReactions]),
    ),
  );
  const [bursts, setBursts] = useState([]);

  const totalCrowdReactions = Object.values(reactionCounts).reduce(
    (sum, val) => sum + val,
    0,
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0.12 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: true,
            },
          },
        );
      }

      gsap.from('.reaction-card', {
        y: 44,
        opacity: 0,
        rotateX: 10,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reaction-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.utils.toArray('.reaction-meter-fill').forEach((el) => {
        const targetWidth = el.getAttribute('data-width') || '90%';
        gsap.fromTo(
          el,
          { width: '0%' },
          {
            width: targetWidth,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray('.reaction-counter').forEach((el) => {
        const endVal = parseFloat(el.getAttribute('data-value') || '0');
        const suffix = el.getAttribute('data-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: endVal,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${proxy.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTriggerReaction = (platform) => {
    setReactionCounts((prev) => ({
      ...prev,
      [platform.id]: prev[platform.id] + 1,
    }));

    burstSeqRef.current += 1;
    const burstId = `${platform.id}-${burstSeqRef.current}`;
    setBursts((prev) => [
      ...prev.slice(-14),
      { id: burstId, platformId: platform.id, emoji: platform.emoji },
    ]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 900);
  };

  return (
    <section
      ref={sectionRef}
      className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
              WHERE THE MUSIC
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              reacts
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-white/60 sm:text-base">
            How streaming sites, short-form creators, and live crowds react
            across the globe. Tap any reaction pulse to add to the live count.
          </p>
        </div>

        <div className="rounded-2xl border border-[#ff1e8a]/35 bg-[#ff1e8a]/10 px-4 py-2.5 text-right backdrop-blur-sm">
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#ff85c0] uppercase">
            Live Fan Reactions
          </div>
          <div className="font-display text-2xl text-white">
            {totalCrowdReactions.toLocaleString()}+
          </div>
        </div>
      </div>

      {/* Scroll-scrubbed Cross-Platform Reach Bar */}
      <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.025] p-4 backdrop-blur-sm">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold tracking-wider text-white/65 uppercase">
          <span>Combined Multi-Platform Reach</span>
          <span className="text-[#bef264]">4.5B+ Cross-Platform Impressions</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            ref={barRef}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full rounded-full bg-gradient-to-r from-[#ff1e8a] via-[#a855f7] via-[#22d3ee] to-[#bef264]"
          />
        </div>
      </div>

      {/* 6 Platform Cards */}
      <div
        className="reaction-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        style={{ perspective: 1000 }}
      >
        {PLATFORM_REACTIONS.map((item) => {
          const cardBursts = bursts.filter((b) => b.platformId === item.id);

          return (
            <article
              key={item.id}
              className="reaction-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-[0.18em] text-white/55 uppercase">
                    {item.platform}
                  </span>
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase"
                    style={{
                      borderColor: `${item.accent}55`,
                      color: item.accent,
                      backgroundColor: `${item.accent}18`,
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Animated Metric Counter */}
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <div>
                    <div
                      data-value={item.metricValue}
                      data-suffix={item.metricSuffix}
                      data-decimals={item.metricDecimals}
                      className={`reaction-counter font-display bg-gradient-to-r ${item.gradient} bg-clip-text text-4xl text-transparent sm:text-5xl`}
                    >
                      {item.metricValue}
                      {item.metricSuffix}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-white/80">
                      {item.metricLabel}
                    </p>
                  </div>

                  {/* Live animated waveform bars */}
                  <div className="flex h-8 items-end gap-1" aria-hidden="true">
                    {[0.35, 0.7, 0.45, 0.9, 0.55].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{
                          scaleY: [h, 1, h * 0.5, 0.85, h],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.1 + i * 0.18,
                          ease: 'easeInOut',
                        }}
                        style={{
                          backgroundColor: item.accent,
                          transformOrigin: 'bottom',
                        }}
                        className="h-7 w-1 rounded-full opacity-80"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-white/50">
                  {item.subMetric}
                </p>

                {/* Reach Progress Fill */}
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    data-width={`${item.reachPercent}%`}
                    className={`reaction-meter-fill h-full rounded-full bg-gradient-to-r ${item.gradient}`}
                  />
                </div>
              </div>

              {/* Interactive Reaction Button */}
              <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-xs text-white/55">
                  {reactionCounts[item.id].toLocaleString()} {item.reactionLabel}
                </span>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleTriggerReaction(item)}
                  className="relative cursor-pointer rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-bold text-white transition hover:border-white/35 hover:bg-white/15"
                >
                  {item.emoji} React +1
                </motion.button>

                {/* Floating Emoji Particle Bursts */}
                <div className="pointer-events-none absolute right-4 bottom-6">
                  <AnimatePresence>
                    {cardBursts.map((b) => (
                      <motion.span
                        key={b.id}
                        initial={{ opacity: 1, y: 0, scale: 0.8 }}
                        animate={{ opacity: 0, y: -48, scale: 1.45 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="absolute right-0 text-lg"
                      >
                        {b.emoji}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
