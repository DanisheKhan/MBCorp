import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { AWARDS_LIST } from '../data/siteData';
import RecordMilestones from '../components/RecordMilestones';
import WinningSoundtracks from '../components/WinningSoundtracks';
import { PageNextStep, PageShell, SectionHeader } from '../components/ui/layout-primitives';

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
  const spotRef = useRef(null);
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
    if (spotRef.current) {
      spotRef.current.style.setProperty('--tx', `${e.clientX - rect.left}px`);
      spotRef.current.style.setProperty('--ty', `${e.clientY - rect.top}px`);
      spotRef.current.style.opacity = '1';
    }
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    if (spotRef.current) {
      spotRef.current.style.opacity = '0';
    }
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.article
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.48, delay: index * 0.08 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative isolate h-full overflow-hidden rounded-2xl border border-amber-400/30 bg-[#0b0915]/92 p-3 shadow-[0_14px_38px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-amber-400/80 hover:shadow-[0_20px_48px_rgba(250,204,21,0.22)]"
      >
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(280px circle at var(--tx, 50%) var(--ty, 50%), rgba(250, 204, 21, 0.18), transparent 70%)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#facc15] to-transparent transition-transform duration-300 group-hover:scale-x-100"
        />

        {/* Top inset golden frame */}
        <div className="flex min-h-[145px] flex-col justify-between rounded-xl border border-amber-400/20 bg-gradient-to-b from-amber-500/[0.08] via-amber-500/[0.02] to-transparent p-5 transition-colors duration-300 group-hover:border-amber-400/40">
          <div className="origin-left transition-transform duration-300 group-hover:scale-110">
            <AwardBadgeIcon type={award.icon} />
          </div>
          <div className="font-display mt-6 text-4xl tracking-wide text-[#facc15] sm:text-5xl">
            {award.yearOrOrg}
          </div>
        </div>

        {/* Lower detail compartment */}
        <div className="px-3 pt-4 pb-3">
          <h2 className="font-display text-lg tracking-wide text-white uppercase transition-colors group-hover:text-[#fef08a] sm:text-xl">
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

export default function AwardsPage({ activeTrack, onPlayInBar, onNavigate }) {
  return (
    <PageShell>
      {/* Header & Trophy Grid */}
      <section>
        <SectionHeader
          as="h1"
          primary="TROPHY"
          accent="shelf"
          className="mb-6"
        />

        {/* Giant Hero Callout */}
        <div>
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

        {/* Balanced 4-Column Trophy Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS_LIST.map((award, idx) => (
            <TrophyCard key={award.id} award={award} index={idx} />
          ))}
        </div>
      </section>

      {/* RECORD BOOKS — ANIMATED MILESTONE RINGS */}
      <RecordMilestones />

      {/* WINNING SOUNDTRACKS SPOTLIGHT */}
      <WinningSoundtracks activeTrack={activeTrack} onPlayInBar={onPlayInBar} />

      <PageNextStep
        eyebrow="Next Chapter"
        title="ENTER THE MB CORP UNIVERSE"
        description="Discover all five entertainment divisions, MB Music Academy, and Live 101 bookings."
        ctaLabel="Explore Universe"
        targetPage="universe"
        onNavigate={onNavigate}
        accentColor="#a855f7"
      />
    </PageShell>
  );
}
