import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  EXPLORE_CARDS,
  HOME_STATS,
  MARQUEE_SONGS,
  ONE_BILLION_CLUB,
} from '../data/siteData';
import HomeSonicBento from '../components/HomeSonicBento';
import HomeErasSpotlight from '../components/HomeErasSpotlight';
import { HoverEffectCard, HoverEffectGrid } from '../components/ui/aceternity-cards';
import { BorderBeam, MiniEqualizer, NumberTicker } from '../components/ui/magic-ui';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomePage({
  onNavigate,
  onPlayTrackById,
  onPlayInBar,
  activeTrack,
  onOpenCrateCategory,
}) {
  const [hoveredClubIdx, setHoveredClubIdx] = useState(null);
  // 6 copies (2 halves of 3x) ensures each half exceeds ultra-wide viewports so text never runs empty
  const repeatedMarquee = [
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-white/80 uppercase">
                <span className="h-2 w-2 animate-pulse rounded-full bg-gradient-to-r from-[#ff1e8a] to-[#22d3ee]" />
                Manmeet &amp; Harmeet Singh
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 flex flex-col leading-[0.88] tracking-tight uppercase select-none"
            >
              <span className="font-display animate-beats-gradient text-[4.5rem] sm:text-[6.25rem] lg:text-[7.5rem]">
                BEATS
              </span>
              <span className="font-display text-[4.5rem] text-white sm:text-[6.25rem] lg:text-[7.5rem]">
                BADE
              </span>
              <span className="font-display text-[4.5rem] text-white sm:text-[6.25rem] lg:text-[7.5rem]">
                BADE
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg"
            >
              Two brothers, one loud legacy. Bollywood&apos;s party anthems,
              independent hits and a music universe, all from one jodi.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('music')}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff1e8a] to-[#e11d74] px-6 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(255,30,138,0.48)] transition-shadow hover:shadow-[0_0_40px_rgba(255,30,138,0.68)]"
              >
                <span>Play the vinyls</span>
                <svg width="13" height="13" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M2.5 1.8L10 6L2.5 10.2V1.8Z" />
                </svg>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('brothers')}
                className="cursor-pointer rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/10"
              >
                Meet the brothers
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Hero Arch Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Ambient multi-color neon aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-t-full rounded-b-[40px] bg-gradient-to-tr from-[#ff1e8a]/35 via-[#a855f7]/25 to-[#f59e0b]/30 opacity-80 blur-2xl"
              />

              {/* Subtle floating motion */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
                className="relative rounded-t-full rounded-b-[28px] bg-gradient-to-b from-[#ff1e8a] via-[#a855f7] to-[#f97316] p-[2.5px] shadow-[0_20px_60px_rgba(255,30,138,0.28)]"
              >
                <div className="overflow-hidden rounded-t-full rounded-b-[26px] bg-[#09080f] p-2">
                  <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-full rounded-b-[20px]">
                    <img
                      src="/meetbros.jpg"
                      alt="Manmeet and Harmeet Singh - Meet Bros"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09080f]/80 via-[#09080f]/20 to-transparent" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CRISSCROSSING DIAGONAL MARQUEES */}
      <section
        aria-label="Hit tracks marquee"
        className="relative mt-[63px] h-32 w-full overflow-hidden sm:mt-[79px] sm:h-36"
      >
        {/* Back Strip (+2.5deg, scrolling reverse) */}
        <div
          aria-hidden="true"
          className="marquee-wrapper absolute top-1/2 left-1/2 w-[112vw] -translate-x-1/2 -translate-y-1/2 rotate-[2.5deg] border-y border-white/15 bg-gradient-to-r from-[#4c1d95] via-[#2563eb] to-[#0891b2] py-2.5 shadow-[0_0_35px_rgba(34,211,238,0.22)] sm:py-3"
        >
          <div className="animate-marquee-reverse items-center">
            {repeatedMarquee.map((song, idx) => (
              <div key={`reverse-${song}-${idx}`} className="flex items-center">
                <span className="font-display px-5 text-lg tracking-wider text-white/95 uppercase sm:text-2xl">
                  {song}
                </span>
                <span className="text-sm text-[#bef264]" aria-hidden="true">
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Front Strip (-2.5deg, primary hot-pink-to-purple ribbon) */}
        <div className="marquee-wrapper absolute top-1/2 left-1/2 z-10 w-[112vw] -translate-x-1/2 -translate-y-1/2 -rotate-[2.5deg] border-y border-white/25 bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] py-2.5 shadow-[0_12px_45px_rgba(0,0,0,0.65),0_0_42px_rgba(255,30,138,0.38)] sm:py-3">
          <div className="animate-marquee items-center">
            {repeatedMarquee.map((song, idx) => (
              <div key={`${song}-${idx}`} className="flex items-center">
                <span className="font-display px-5 text-lg tracking-wider text-white uppercase sm:text-2xl">
                  {song}
                </span>
                <span className="text-sm text-white/90" aria-hidden="true">
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="mx-auto mt-10 max-w-6xl px-4 sm:mt-14 sm:px-6 lg:px-8">
        <HoverEffectGrid
          layoutId="home-stats-hover"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {HOME_STATS.map((stat, idx) => (
            <HoverEffectCard
              key={stat.label}
              index={idx}
              delay={idx * 0.06}
              accentColor={stat.accentColor}
              cardClassName="px-5 py-5"
            >
              {({ isHovered }) => (
                <>
                  <div
                    className="font-display text-3xl tracking-wide transition-colors duration-300 sm:text-4xl"
                    style={{ color: isHovered ? stat.accentColor : '#ffffff' }}
                  >
                    <NumberTicker
                      value={stat.numericValue}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-white/55 transition-colors group-hover:text-white/80 sm:text-sm">
                    {stat.label}
                  </div>
                </>
              )}
            </HoverEffectCard>
          ))}
        </HoverEffectGrid>
      </section>

      {/* THE SOUND — MAGIC UI BENTO HUB */}
      <HomeSonicBento
        activeTrack={activeTrack}
        onPlayInBar={onPlayInBar}
        onOpenCrateCategory={onOpenCrateCategory}
      />

      {/* THE 1B CLUB */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-baseline gap-3"
        >
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            THE
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            1B club
          </span>
        </motion.div>

        <div
          onMouseLeave={() => setHoveredClubIdx(null)}
          className="relative isolate rounded-3xl border border-white/12 bg-[#0b0915]/75 backdrop-blur-md"
        >
          <BorderBeam duration={12} colorFrom="#4ade80" colorTo="#22d3ee" />
          <div className="divide-y divide-white/10 overflow-hidden rounded-[inherit]">
            {ONE_BILLION_CLUB.map((item, index) => {
              const isHovered = hoveredClubIdx === index;
              const isPlaying = activeTrack?.id === item.trackId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  onMouseEnter={() => setHoveredClubIdx(index)}
                  onClick={() => onPlayTrackById(item.trackId)}
                  className="group relative flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-6 text-left sm:px-8 sm:py-7"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="billion-club-row-glow"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10"
                      style={{
                        background: `linear-gradient(90deg, ${item.accentColor}16, rgba(255,255,255,0.03) 65%, transparent)`,
                      }}
                    />
                  )}

                  <motion.div
                    animate={{ x: isHovered ? 8 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  >
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-2xl tracking-wide text-white uppercase transition-colors group-hover:text-[#ff4da6] sm:text-4xl">
                        {item.title}
                      </h3>
                      {(isHovered || isPlaying) && (
                        <MiniEqualizer
                          active
                          color={isPlaying ? '#ff1e8a' : item.accentColor}
                        />
                      )}
                    </div>
                    <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-white/45 uppercase">
                      {item.meta}
                    </p>
                  </motion.div>

                  <div className="flex items-center gap-3">
                    <motion.span
                      animate={{ scale: isHovered ? 1.06 : 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`font-display bg-gradient-to-r ${item.gradient} bg-clip-text text-3xl text-transparent sm:text-5xl`}
                    >
                      {item.views}
                    </motion.span>
                    <span
                      className={`hidden rounded-full border px-3 py-1 text-xs font-bold transition-all duration-200 sm:inline-flex ${
                        isHovered || isPlaying
                          ? 'translate-x-0 border-[#ff1e8a]/50 bg-[#ff1e8a]/15 text-white opacity-100'
                          : '-translate-x-2 border-white/10 text-white/35 opacity-0'
                      }`}
                    >
                      {isPlaying ? '♪ Live' : 'Play ▶'}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1 text-[11px] font-medium tracking-widest text-white/50 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
            YouTube &amp; Streaming Milestones
          </span>
        </div>
      </section>

      {/* ICONIC ERAS — ACETERNITY FOCUS CARDS */}
      <HomeErasSpotlight activeTrack={activeTrack} onPlayInBar={onPlayInBar} />

      {/* EXPLORE KARO */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-baseline gap-3"
        >
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            EXPLORE
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            karo
          </span>
        </motion.div>

        <HoverEffectGrid
          layoutId="explore-karo-hover"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {EXPLORE_CARDS.map((card, index) => (
            <HoverEffectCard
              key={card.id}
              index={index}
              delay={index * 0.06}
              accentColor={card.accentColor}
              onClick={() => onNavigate(card.id)}
              cardClassName="p-6"
            >
              {({ isHovered }) => (
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`font-display text-2xl tracking-wide text-white uppercase transition-colors duration-300 ${card.accent}`}
                    >
                      {card.title}
                    </h3>
                    <motion.span
                      animate={{
                        x: isHovered ? 3 : 0,
                        y: isHovered ? -3 : 0,
                        opacity: isHovered ? 1 : 0.4,
                      }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      style={{ color: isHovered ? card.accentColor : '#ffffff' }}
                      className="text-sm font-bold"
                      aria-hidden="true"
                    >
                      ↗
                    </motion.span>
                  </div>
                  <p className="mt-2 text-sm text-white/55 transition-colors group-hover:text-white/80">
                    {card.subtitle}
                  </p>
                </div>
              )}
            </HoverEffectCard>
          ))}
        </HoverEffectGrid>
      </section>
    </div>
  );
}
