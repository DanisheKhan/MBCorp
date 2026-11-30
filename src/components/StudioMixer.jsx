import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { STUDIO_TRACK_STEMS } from '../data/siteData';
import { BorderBeam } from './ui/magic-ui';
import { ShinyText } from './ui/react-bits';

gsap.registerPlugin(ScrollTrigger);

export default function StudioMixer() {
  const sectionRef = useRef(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const currentTrack = STUDIO_TRACK_STEMS[trackIndex];

  const [levels, setLevels] = useState(() =>
    Object.fromEntries(currentTrack.stems.map((s) => [s.id, s.level])),
  );
  const [mutedIds, setMutedIds] = useState([]);
  const [soloId, setSoloId] = useState(null);

  const handleSelectTrack = (idx) => {
    const next = STUDIO_TRACK_STEMS[idx];
    setTrackIndex(idx);
    setLevels(Object.fromEntries(next.stems.map((s) => [s.id, s.level])));
    setMutedIds([]);
    setSoloId(null);
  };

  const toggleMute = (id) => {
    setMutedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSolo = (id) => {
    setSoloId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.mixer-channel', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.mixer-deck',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeCount = currentTrack.stems.filter((stem) => {
    if (soloId) return stem.id === soloId && !mutedIds.includes(stem.id);
    return !mutedIds.includes(stem.id);
  }).length;

  return (
    <section
      ref={sectionRef}
      className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
              STUDIO
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              console
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
            Break down the signature Meet Bros stem architecture. Solo, mute,
            and ride the faders across four production layers.
          </p>
        </div>

        {/* Track Preset Pills */}
        <div className="flex flex-wrap gap-2">
          {STUDIO_TRACK_STEMS.map((track, idx) => {
            const isSelected = idx === trackIndex;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => handleSelectTrack(idx)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#ff1e8a] to-[#a855f7] text-white shadow-[0_0_20px_rgba(255,30,138,0.4)]'
                    : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white'
                }`}
              >
                {track.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Console Shell */}
      <div className="mixer-deck relative isolate rounded-3xl border border-white/12 bg-[#0a0814]/90 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-7">
        <BorderBeam duration={12} colorFrom="#ff1e8a" colorTo="#22d3ee" />
        {/* Console Status Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80]" />
            <div>
              <div className="font-display text-xl tracking-wide text-white uppercase">
                {currentTrack.title}
              </div>
              <div className="text-xs text-white/50">
                <ShinyText>{currentTrack.film}</ShinyText>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wider uppercase">
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-white/80">
              {currentTrack.bpm} BPM
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[#22d3ee]">
              {currentTrack.keySignature}
            </span>
            <span className="rounded-full border border-[#ff1e8a]/35 bg-[#ff1e8a]/15 px-3 py-1 text-[#ff85c0]">
              {soloId ? 'Solo Active' : `${activeCount}/4 Stems Live`}
            </span>
          </div>
        </div>

        {/* 4 Stem Channels */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {currentTrack.stems.map((stem) => {
            const isMuted = mutedIds.includes(stem.id);
            const isSolo = soloId === stem.id;
            const isAudible = soloId ? isSolo && !isMuted : !isMuted;
            const level = levels[stem.id] ?? stem.level;
            const activeBars = isAudible ? Math.round((level / 100) * 8) : 0;

            return (
              <motion.div
                key={stem.id}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className={`mixer-channel flex flex-col justify-between rounded-2xl border p-5 transition-colors hover:border-white/30 ${
                  isAudible
                    ? 'border-white/15 bg-white/[0.03]'
                    : 'border-white/8 bg-white/[0.01] opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: isAudible ? stem.color : '#52525b',
                        boxShadow: isAudible ? `0 0 12px ${stem.color}` : 'none',
                      }}
                    />
                    <span className="font-display text-xl text-white">
                      {isAudible ? `${level}%` : 'MUTE'}
                    </span>
                  </div>

                  <h3 className="mt-2 text-sm font-bold text-white">
                    {stem.name}
                  </h3>

                  {/* 8-Segment LED VU Meter */}
                  <div className="mt-4 flex h-12 items-end gap-1.5" aria-hidden="true">
                    {Array.from({ length: 8 }).map((_, barIdx) => {
                      const lit = barIdx < activeBars;
                      return (
                        <motion.span
                          key={barIdx}
                          animate={
                            lit
                              ? {
                                  scaleY: [0.65, 1, 0.72, 0.95, 0.65],
                                }
                              : { scaleY: 0.25 }
                          }
                          transition={
                            lit
                              ? {
                                  repeat: Infinity,
                                  duration: 0.6 + barIdx * 0.08,
                                  ease: 'easeInOut',
                                }
                              : { duration: 0.2 }
                          }
                          style={{
                            height: `${35 + barIdx * 8}%`,
                            backgroundColor: lit ? stem.color : 'rgba(255,255,255,0.1)',
                            transformOrigin: 'bottom',
                          }}
                          className="flex-1 rounded-sm"
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Fader & Mute/Solo Controls */}
                <div className="mt-5 space-y-3">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={level}
                    aria-label={`${stem.name} fader level`}
                    onChange={(e) =>
                      setLevels((prev) => ({
                        ...prev,
                        [stem.id]: Number(e.target.value),
                      }))
                    }
                    style={{ accentColor: stem.color }}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/15"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => toggleMute(stem.id)}
                      className={`cursor-pointer rounded-lg border py-1.5 text-[11px] font-extrabold tracking-widest uppercase transition ${
                        isMuted
                          ? 'border-rose-500 bg-rose-500/20 text-rose-300'
                          : 'border-white/12 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      Mute
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSolo(stem.id)}
                      className={`cursor-pointer rounded-lg border py-1.5 text-[11px] font-extrabold tracking-widest uppercase transition ${
                        isSolo
                          ? 'border-[#facc15] bg-[#facc15]/20 text-[#fef08a]'
                          : 'border-white/12 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      Solo
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
