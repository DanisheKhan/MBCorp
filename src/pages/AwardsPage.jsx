import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  AWARDS_LEDGER,
  AWARDS_LIST,
  AWARD_MILESTONE_MOMENTS,
} from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

function AwardBadgeIcon({ type }) {
  if (type === 'star') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2.5L14.8 8.3L21.2 9.2L16.6 13.7L17.7 20.1L12 17.1L6.3 20.1L7.4 13.7L2.8 9.2L9.2 8.3L12 2.5Z"
          fill="#facc15"
          stroke="#fef08a"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === 'medal') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M8 2H16L14 8H10L8 2Z" fill="#ef4444" fillOpacity="0.85" />
        <circle cx="12" cy="14" r="6" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.4" />
        <path
          d="M12 11L13 13.1L15.3 13.4L13.6 15L14 17.3L12 16.2L10 17.3L10.4 15L8.7 13.4L11 13.1L12 11Z"
          fill="#fef9c3"
        />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 4H18V9C18 12.3 15.3 15 12 15C8.7 15 6 12.3 6 9V4Z"
        fill="#f59e0b"
        stroke="#fde047"
        strokeWidth="1.3"
      />
      <path
        d="M6 5.5H3.5C3.5 8.5 4.8 10.5 6 10.5M18 5.5H20.5C20.5 8.5 19.2 10.5 18 10.5"
        stroke="#fde047"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M12 15V19M8.5 20H15.5" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function TrophyCard({ award, index }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 22,
  });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.article
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: index * 0.08 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative h-full overflow-hidden rounded-2xl border border-amber-400/30 bg-[#0d0a14]/90 p-3 shadow-[0_14px_38px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-amber-400/70 hover:shadow-[0_18px_45px_rgba(250,204,21,0.16)]"
      >
        {/* Golden diagonal hover shimmer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-amber-300/15 to-transparent transition-all duration-700 group-hover:left-[150%]"
        />

        {/* Top inset golden frame */}
        <div className="flex min-h-[145px] flex-col justify-between rounded-xl border border-amber-400/20 bg-gradient-to-b from-amber-500/[0.08] via-amber-500/[0.02] to-transparent p-5">
          <div className="transition-transform duration-300 group-hover:scale-110">
            <AwardBadgeIcon type={award.icon} />
          </div>
          <div className="font-display mt-6 text-4xl tracking-wide text-[#facc15] sm:text-5xl">
            {award.yearOrOrg}
          </div>
        </div>

        {/* Lower detail compartment */}
        <div className="px-3 pt-4 pb-3">
          <h2 className="font-display text-lg tracking-wide text-white uppercase sm:text-xl">
            {award.title}
          </h2>
          <p className="mt-1 text-xs text-white/55 sm:text-sm">{award.subtitle}</p>
          {award.tag && (
            <span className="mt-3 inline-block rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-amber-200/85 uppercase">
              {award.tag}
            </span>
          )}
        </div>
      </motion.article>
    </div>
  );
}

const FILTER_TABS = ['All', 'Win', 'Nomination'];

export default function AwardsPage() {
  const pageRef = useRef(null);
  const [filter, setFilter] = useState('All');

  const filteredLedger =
    filter === 'All'
      ? AWARDS_LEDGER
      : AWARDS_LEDGER.filter((entry) => entry.status === filter);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.from('.award-moment-card', {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.award-moments-grid',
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
              TROPHY
            </h1>
            <span className="font-serif-accent text-5xl text-[#ff3b9a] sm:text-6xl">
              shelf
            </span>
          </div>

          {/* Giant Hero Callout */}
          <div className="mt-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display bg-gradient-to-r from-[#4ade80] via-[#22d3ee] to-[#bef264] bg-clip-text text-[5.5rem] leading-none text-transparent sm:text-[7.5rem]"
            >
              15+
            </motion.div>
            <p className="mt-2 text-sm text-white/65 sm:text-base">
              major awards across Filmfare, IIFA and more.
            </p>
          </div>
        </motion.div>

        {/* Awards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AWARDS_LIST.map((award, idx) => (
            <TrophyCard key={award.id} award={award} index={idx} />
          ))}
        </div>
      </div>

      {/* FILTERABLE HONOURS LEDGER */}
      <section>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
                NOMINATIONS &amp;
              </h2>
              <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
                honours
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
              Complete recognition ledger across Bollywood film awards and live
              performance ceremonies.
            </p>
          </div>

          <div className="flex gap-2">
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    isSelected
                      ? 'text-[#09080f]'
                      : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="awards-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#facc15] shadow-[0_0_20px_rgba(250,204,21,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] backdrop-blur-sm">
          <AnimatePresence mode="popLayout">
            {filteredLedger.map((row) => (
              <motion.div
                key={`${row.ceremony}-${row.category}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.04] sm:px-7 sm:py-5"
              >
                <div className="flex items-center gap-4">
                  <span className="font-display w-16 text-xl text-[#facc15]">
                    {row.year}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white sm:text-base">
                      {row.category}
                    </h3>
                    <p className="text-xs text-white/55">
                      {row.ceremony} &middot; {row.work}
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-widest uppercase ${
                    row.status === 'Win'
                      ? 'border-amber-400/50 bg-amber-400/15 text-[#fde047]'
                      : 'border-purple-400/40 bg-purple-400/15 text-purple-200'
                  }`}
                >
                  {row.status}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* MILESTONE MOMENTS */}
      <section>
        <div className="mb-8 flex items-baseline gap-3">
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            MILESTONE
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            moments
          </span>
        </div>

        <div className="award-moments-grid grid grid-cols-1 gap-5 md:grid-cols-3">
          {AWARD_MILESTONE_MOMENTS.map((moment) => (
            <div
              key={moment.year}
              className="award-moment-card rounded-2xl border border-amber-400/20 bg-white/[0.025] p-6 backdrop-blur-sm transition-colors hover:border-amber-400/55"
            >
              <span className="font-display text-2xl text-[#facc15]">
                {moment.year}
              </span>
              <h3 className="font-display mt-2 text-xl tracking-wide text-white uppercase">
                {moment.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {moment.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
