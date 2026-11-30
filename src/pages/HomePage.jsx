import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  COLLAB_ARTISTS,
  EXPLORE_CARDS,
  HOME_STATS,
  MARQUEE_SONGS,
  ONE_BILLION_CLUB,
  SOUND_SIGNATURE_PILLARS,
} from '../data/siteData';
import SoundwaveStage from '../components/SoundwaveStage';
import PlatformReactions from '../components/PlatformReactions';
import StudioMixer from '../components/StudioMixer';
import TourPulse from '../components/TourPulse';

gsap.registerPlugin(ScrollTrigger);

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

const STAT_META = [
  { target: 3.95, suffix: 'M+', decimals: 2 },
  { target: 2.4, suffix: 'M+', decimals: 1 },
  { target: 780, suffix: 'K+', decimals: 0 },
  { target: 15, suffix: '+', decimals: 0 },
  { target: 60, suffix: '+', decimals: 0 },
];

const CLUB_BAR_WIDTHS = ['82%', '96%', '68%'];

export default function HomePage({ onNavigate, onPlayTrackById, activeTrack }) {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const frontMarqueeRef = useRef(null);
  const backMarqueeRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const archParallaxY = useTransform(heroScroll, [0, 1], [0, 52]);
  const archGlowScale = useTransform(heroScroll, [0, 1], [1, 1.18]);

  // 6 copies (2 halves of 3x) ensures each half exceeds ultra-wide viewports so text never runs empty
  const repeatedMarquee = [
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
    ...MARQUEE_SONGS,
  ];

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Velocity-reactive boost on the crisscrossing marquee animations
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 400, 3.2);
          const rate = 1 + velocity;
          [frontMarqueeRef.current, backMarqueeRef.current].forEach((el) => {
            if (!el) return;
            const anims = el.getAnimations();
            anims.forEach((anim) => {
              anim.playbackRate = rate;
            });
          });
        },
      });

      // Stats Strip numeric count-ups
      gsap.utils.toArray('.home-stat-value').forEach((el) => {
        const endVal = parseFloat(el.getAttribute('data-target') || '0');
        const suffix = el.getAttribute('data-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: endVal,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${proxy.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // 1B Club animated view-share progress bars
      gsap.utils.toArray('.club-bar-fill').forEach((bar) => {
        const w = bar.getAttribute('data-width') || '80%';
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: w,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      // Collab gallery staggered reveal
      gsap.from('.collab-card', {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.collab-grid',
          start: 'top 84%',
          once: true,
        },
      });

      // Sound signature pillars reveal
      gsap.from('.signature-pillar', {
        y: 36,
        scale: 0.96,
        opacity: 0,
        duration: 0.68,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.signature-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24"
      >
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

          {/* Right Hero Arch Frame with Scroll Parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            style={{ y: archParallaxY }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Ambient multi-color neon aura */}
              <motion.div
                aria-hidden="true"
                style={{ scale: archGlowScale }}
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

      {/* CRISSCROSSING DIAGONAL MARQUEES (Velocity-Reactive) */}
      <section
        aria-label="Hit tracks marquee"
        className="relative mt-[63px] h-32 w-full overflow-hidden sm:mt-[79px] sm:h-36"
      >
        {/* Back Strip (+2.5deg, scrolling reverse) */}
        <div
          aria-hidden="true"
          className="marquee-wrapper absolute top-1/2 left-1/2 w-[112vw] -translate-x-1/2 -translate-y-1/2 rotate-[2.5deg] border-y border-white/15 bg-gradient-to-r from-[#4c1d95] via-[#2563eb] to-[#0891b2] py-2.5 shadow-[0_0_35px_rgba(34,211,238,0.22)] sm:py-3"
        >
          <div ref={backMarqueeRef} className="animate-marquee-reverse items-center">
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
          <div ref={frontMarqueeRef} className="animate-marquee items-center">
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
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {HOME_STATS.map((stat, idx) => {
            const meta = STAT_META[idx];
            return (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 backdrop-blur-sm transition-all duration-300 hover:border-[#facc15]/75 hover:bg-white/[0.05] hover:shadow-[0_0_26px_rgba(250,204,21,0.18)]"
              >
                <div
                  data-target={meta.target}
                  data-suffix={meta.suffix}
                  data-decimals={meta.decimals}
                  className="home-stat-value font-display text-3xl tracking-wide text-white transition-colors group-hover:text-[#fef08a] sm:text-4xl"
                >
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs font-medium text-white/55 sm:text-sm">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* THREE.JS 3D SOUNDWAVE REACTIVE STAGE */}
      <SoundwaveStage activeTrack={activeTrack} />

      {/* GSAP GLOBAL PLATFORM & CROWD REACTIONS */}
      <PlatformReactions />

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

        <div className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
          {ONE_BILLION_CLUB.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ x: 6 }}
              onClick={() => onPlayTrackById(item.trackId)}
              className="group w-full cursor-pointer px-5 py-6 text-left transition-colors duration-200 hover:bg-white/[0.045] sm:px-8 sm:py-7"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-white uppercase transition-colors group-hover:text-[#ff4da6] sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-white/45 uppercase">
                    {item.meta}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`font-display bg-gradient-to-r ${item.gradient} bg-clip-text text-3xl text-transparent sm:text-5xl`}
                  >
                    {item.views}
                  </span>
                  <span className="hidden text-xs font-semibold text-white/35 transition-opacity group-hover:opacity-100 sm:inline-block sm:opacity-0">
                    Play ▶
                  </span>
                </div>
              </div>

              {/* Animated view-share meter */}
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  data-width={CLUB_BAR_WIDTHS[index]}
                  className={`club-bar-fill h-full rounded-full bg-gradient-to-r ${item.gradient}`}
                />
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1 text-[11px] font-medium tracking-widest text-white/50 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
            YouTube &amp; Streaming Milestones
          </span>
        </div>
      </section>

      {/* INTERACTIVE STUDIO BEAT-STEM CONSOLE */}
      <StudioMixer />

      {/* COLLAB GALLERY */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-3">
              <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
                COLLAB
              </h2>
              <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
                gallery
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
              Iconic voices, cinema banners, and chartbuster partnerships across
              Bollywood and independent music.
            </p>
          </div>
          <span className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1 text-[11px] font-semibold tracking-widest text-white/55 uppercase">
            Tap any card to spin
          </span>
        </div>

        <div className="collab-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COLLAB_ARTISTS.map((collab) => (
            <motion.button
              key={collab.id}
              type="button"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onPlayTrackById(collab.trackId)}
              className="collab-card group cursor-pointer rounded-2xl border border-white/12 bg-white/[0.025] p-6 text-left backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.045]"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase"
                  style={{
                    borderColor: `${collab.accent}55`,
                    color: collab.accent,
                    backgroundColor: `${collab.accent}18`,
                  }}
                >
                  {collab.era}
                </span>
                <span className="text-xs text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white">
                  Play &rarr;
                </span>
              </div>
              <h3 className="font-display mt-4 text-2xl tracking-wide text-white uppercase">
                {collab.artist}
              </h3>
              <p className="mt-1.5 text-xs text-white/60 sm:text-sm">
                {collab.tracks}
              </p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* SOUND SIGNATURE PILLARS */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-baseline gap-3">
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            SOUND
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            signature
          </span>
        </div>

        <div className="signature-grid grid grid-cols-1 gap-5 md:grid-cols-3">
          {SOUND_SIGNATURE_PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              className="signature-pillar group relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.025] p-6 backdrop-blur-sm transition-colors hover:border-white/30"
            >
              <span
                className="font-display text-5xl opacity-30 transition-opacity group-hover:opacity-65"
                style={{ color: pillar.accent }}
              >
                {pillar.step}
              </span>
              <h3 className="font-display mt-3 text-2xl tracking-wide text-white uppercase">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[#ff1e8a]/25 bg-gradient-to-r from-[#ff1e8a]/10 via-[#a855f7]/10 to-[#22d3ee]/10 px-6 py-5 text-center backdrop-blur-sm">
          <p className="font-serif-accent text-lg text-white/90 sm:text-xl">
            &ldquo;Two voices, one pulse &mdash; from Mumbai studio late nights to
            global arenas.&rdquo;
          </p>
        </div>
      </section>

      {/* GLOBAL STAGE PULSE */}
      <TourPulse onNavigate={onNavigate} />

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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPLORE_CARDS.map((card, index) => (
            <motion.button
              key={card.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(card.id)}
              className={`group cursor-pointer rounded-2xl border border-white/12 bg-white/[0.025] p-6 text-left backdrop-blur-sm transition-all duration-300 ${card.glow}`}
            >
              <h3
                className={`font-display text-2xl tracking-wide text-white uppercase transition-colors ${card.accent}`}
              >
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm text-white/55">{card.subtitle}</p>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
}
