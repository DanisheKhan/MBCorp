import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MILESTONE_DEBUTS,
  MILESTONE_MOMENTS,
  MILESTONE_SCALE,
  MILESTONE_SCREEN_ICONS,
  MILESTONE_UNIVERSE_VOICES,
  MILESTONE_WORLD_FILTERS,
} from '../data/siteData';
import { HoverEffectCard, HoverEffectGrid } from '../components/ui/aceternity-cards';
import { BorderBeam, MiniEqualizer, NumberTicker } from '../components/ui/magic-ui';
import {
  PageNextStep,
  PageShell,
  PillTabs,
  SectionHeader,
} from '../components/ui/layout-primitives';
import { ShinyText, SpotlightCard } from '../components/ui/react-bits';

function ArchCrest({ images = [], year, gradient, accentColor }) {
  const isDual = images.length > 1;
  return (
    <div className="relative mx-auto w-full max-w-[240px] sm:mx-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 opacity-85"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${accentColor}30 0%, transparent 72%)`,
        }}
      />
      <div
        className={`relative rounded-t-full rounded-b-[24px] bg-gradient-to-b ${gradient} p-[2px] shadow-[0_16px_45px_rgba(0,0,0,0.7)]`}
      >
        <div className="overflow-hidden rounded-t-full rounded-b-[22px] bg-[#09080f] p-1.5">
          <div className="relative aspect-[4/4.7] overflow-hidden rounded-t-full rounded-b-[18px] bg-[#0d0a18]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${accentColor}26 0%, #09080f 75%)`,
              }}
            />

            {isDual ? (
              <div className="relative grid h-full w-full grid-cols-2 gap-[2px]">
                {images.map((img) => (
                  <div key={img.src} className="relative h-full w-full overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            ) : images[0] ? (
              <img
                src={images[0].src}
                alt={images[0].alt}
                loading="lazy"
                className={`relative h-full w-full transition-transform duration-700 hover:scale-105 ${
                  images[0].isCutout
                    ? 'object-cover object-top pt-3'
                    : 'object-cover object-top'
                }`}
              />
            ) : null}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09080f] via-[#09080f]/55 to-transparent" />

            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-center">
              <span
                className="rounded-full border px-3 py-0.5 text-[10px] font-extrabold tracking-[0.2em] uppercase backdrop-blur-md"
                style={{
                  borderColor: `${accentColor}66`,
                  backgroundColor: 'rgba(9, 8, 15, 0.85)',
                  color: accentColor,
                }}
              >
                {year}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MilestonePage({ activeTrack, onPlayInBar, onNavigate }) {
  const [selectedWorld, setSelectedWorld] = useState('All Moments');

  const visibleMoments =
    selectedWorld === 'All Moments'
      ? MILESTONE_MOMENTS
      : MILESTONE_MOMENTS.filter((m) => m.world === selectedWorld);

  return (
    <PageShell>
      {/* HERO: OUR MILESTONES (PDF Page 1) */}
      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0915]/85 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#ff1e8a] shadow-[0_0_8px_#ff1e8a]" />
            <ShinyText>Cinema · Spirituality · Public Life</ShinyText>
          </span>

          <SectionHeader
            as="h1"
            primary="OUR"
            accent="milestones"
            className="mt-5 mb-5"
          />

          <p className="font-display text-2xl leading-tight tracking-wide text-[#22d3ee] uppercase sm:text-3xl">
            We don&apos;t just make music.{' '}
            <span className="block sm:inline">
              We make{' '}
              <span className="font-serif-accent text-[#facc15] normal-case">
                iconic moments.
              </span>
            </span>
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            From cinema to spirituality to public life — we turn stories into
            songs the world remembers.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onPlayInBar('hangover')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.38)]"
            >
              <MiniEqualizer active={activeTrack?.id === 'hangover'} color="#ffffff" />
              <span>
                {activeTrack?.id === 'hangover'
                  ? 'Playing Hangover'
                  : 'Play Milestone Track ▶'}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => onNavigate('music')}
              className="cursor-pointer rounded-full border border-white/15 bg-[#0b0915]/85 px-5 py-2.5 text-xs font-bold tracking-wider text-white/85 uppercase transition hover:border-white/35 hover:bg-white/10"
            >
              Explore Full Crate
            </button>
          </div>
        </motion.div>

        {/* Right Neon Arch Portrait (Echoing PDF Page 1 & HomePage Arch) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[350px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 opacity-85"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(255,30,138,0.25) 0%, rgba(168,85,247,0.18) 42%, transparent 72%)',
              }}
            />
            <div className="relative rounded-t-full rounded-b-[30px] bg-gradient-to-b from-[#ff1e8a] via-[#a855f7] to-[#22d3ee] p-[2.5px] shadow-[0_20px_60px_rgba(255,30,138,0.28)]">
              <div className="overflow-hidden rounded-t-full rounded-b-[28px] bg-[#09080f] p-2">
                <div className="relative aspect-[4/4.5] overflow-hidden rounded-t-full rounded-b-[22px]">
                  <img
                    src="/meetbros.jpg"
                    alt="Manmeet and Harmeet Singh - Meet Bros Milestones"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09080f] via-[#09080f]/45 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#0b0915]/90 px-4 py-2.5">
                    <div>
                      <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#ff85c0] uppercase">
                        Meet Bros
                      </p>
                      <p className="font-display text-sm tracking-wide text-white uppercase">
                        3 Worlds · 1 Sound
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80] shadow-[0_0_10px_#4ade80]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* THE SCALE: OUR MILESTONES, OUR IMPACT (PDF Page 7) */}
      <section>
        <SectionHeader
          primary="THE"
          accent="scale"
          subtitle="Our milestones, our impact — measured in live crowds, rapid studio turnarounds, and cultural reach."
        />

        <HoverEffectGrid
          layoutId="milestone-scale-hover"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {MILESTONE_SCALE.map((stat, idx) => (
            <HoverEffectCard
              key={stat.id}
              index={idx}
              delay={idx * 0.06}
              accentColor={stat.accentColor}
              cardClassName="p-6"
            >
              {({ isHovered }) => (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div
                      className="font-display text-4xl tracking-wide transition-colors duration-300 sm:text-5xl"
                      style={{ color: stat.accentColor }}
                    >
                      <NumberTicker
                        value={stat.value}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed font-medium text-white/75 transition-colors group-hover:text-white">
                      {stat.label}
                    </p>
                  </div>
                  <span
                    className="mt-6 block h-[2px] w-12 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: stat.accentColor,
                      width: isHovered ? '100%' : '3rem',
                      opacity: isHovered ? 1 : 0.75,
                    }}
                  />
                </div>
              )}
            </HoverEffectCard>
          ))}
        </HoverEffectGrid>
      </section>

      {/* ICONIC MOMENTS ACROSS 3 WORLDS (PDF Pages 2, 3, 4, 5) */}
      <section>
        <SectionHeader
          primary="ICONIC"
          accent="moments"
          subtitle="Superstars, screen legends, national voices, and spiritual stages — every milestone tells a story."
          className="mb-6"
        />

        <PillTabs
          layoutId="milestone-world-filter"
          variant="brand"
          value={selectedWorld}
          onChange={setSelectedWorld}
          items={MILESTONE_WORLD_FILTERS}
          className="mb-10"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedWorld}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="space-y-6"
          >
            {visibleMoments.map((moment, idx) => {
              const isPlaying = Boolean(
                moment.trackId && activeTrack?.id === moment.trackId,
              );
              return (
                <motion.article
                  key={moment.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <SpotlightCard
                    spotlightColor={`${moment.accentColor}26`}
                    className="relative overflow-hidden p-6 sm:p-8"
                  >
                    <BorderBeam
                      duration={11 + idx * 1.5}
                      delay={idx * 1.2}
                      colorFrom={moment.accentColor}
                      colorTo="#ff1e8a"
                    />

                    <div className="grid items-center gap-8 lg:grid-cols-12">
                      {/* Left Story Content */}
                      <div className="lg:col-span-8">
                        <span
                          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-extrabold tracking-[0.2em] uppercase"
                          style={{
                            borderColor: `${moment.accentColor}55`,
                            backgroundColor: `${moment.accentColor}14`,
                            color: moment.accentColor,
                          }}
                        >
                          {moment.eyebrow}
                        </span>

                        <h3 className="font-display mt-4 text-3xl tracking-wide text-white uppercase sm:text-5xl">
                          {moment.title}
                        </h3>

                        <p className="font-serif-accent mt-1 text-xl text-[#facc15] sm:text-2xl">
                          {moment.serifTagline}
                        </p>

                        {moment.kicker && (
                          <p className="mt-4 text-xs font-extrabold tracking-[0.18em] text-[#22d3ee] uppercase sm:text-sm">
                            {moment.kicker}
                          </p>
                        )}

                        {moment.description && (
                          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                            {moment.description}
                          </p>
                        )}

                        {moment.releases && (
                          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {moment.releases.map((rel) => (
                              <div
                                key={rel.title}
                                className="rounded-2xl border border-white/12 bg-[#0e0b1a]/85 p-4"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <h4 className="font-display text-xl tracking-wide text-[#22d3ee] uppercase">
                                    {rel.title}
                                  </h4>
                                  <span className="rounded-full border border-[#facc15]/35 bg-[#facc15]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#fef08a]">
                                    {rel.badge}
                                  </span>
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                                  {rel.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {(moment.songsLabel || moment.footnote || moment.trackId) && (
                          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                            <div>
                              {moment.songsLabel && (
                                <p className="font-display text-sm tracking-wide text-[#bef264] uppercase sm:text-base">
                                  {moment.songsLabel}
                                </p>
                              )}
                              {moment.footnote && (
                                <p className="mt-1 text-xs text-white/55 sm:text-sm">
                                  {moment.footnote}
                                </p>
                              )}
                            </div>

                            {moment.trackId && (
                              <motion.button
                                type="button"
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => onPlayInBar(moment.trackId)}
                                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold tracking-wider uppercase transition ${
                                  isPlaying
                                    ? 'border-[#ff1e8a] bg-[#ff1e8a] text-white shadow-[0_0_20px_rgba(255,30,138,0.45)]'
                                    : 'border-white/15 bg-white/[0.06] text-white hover:border-white/35 hover:bg-white/15'
                                }`}
                              >
                                <MiniEqualizer
                                  active={isPlaying}
                                  color={isPlaying ? '#ffffff' : moment.accentColor}
                                />
                                <span>
                                  {isPlaying ? 'Now Playing' : `${moment.trackLabel} ▶`}
                                </span>
                              </motion.button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Right Neon Arch Photo */}
                      <div className="flex justify-center lg:col-span-4 lg:justify-end">
                        <ArchCrest
                          images={moment.images}
                          year={moment.year}
                          gradient={moment.archGradient}
                          accentColor={moment.accentColor}
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* DEBUTS & LAUNCHES (PDF Page 6) */}
      <section>
        <SectionHeader
          primary="DEBUTS &"
          accent="launches"
          subtitle="Voices that first stepped into the spotlight on a Meet Bros track."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {MILESTONE_DEBUTS.map((debut, idx) => {
            const isPlaying = Boolean(
              debut.trackId && activeTrack?.id === debut.trackId,
            );
            return (
              <motion.article
                key={debut.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={`${debut.accentColor}28`}
                  className="relative flex h-full flex-col justify-between overflow-hidden p-6"
                >
                  <BorderBeam
                    duration={10 + idx * 1.5}
                    delay={idx * 1.4}
                    colorFrom={debut.accentColor}
                    colorTo="#bef264"
                  />

                  <div>
                    {debut.image && (
                      <div className="relative mb-5 aspect-[4/3.4] overflow-hidden rounded-2xl border border-white/10 bg-[#09080f]">
                        <img
                          src={debut.image}
                          alt={debut.artist}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0915] via-[#0b0915]/45 to-transparent" />
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-2xl tracking-wide text-white uppercase sm:text-3xl">
                        {debut.artist}
                      </h3>
                    </div>

                    <p
                      className="mt-1 text-xs font-extrabold tracking-[0.18em] uppercase"
                      style={{ color: '#bef264' }}
                    >
                      {debut.badge}
                    </p>

                    <div
                      className="my-4 h-px w-full opacity-55"
                      style={{
                        background: `linear-gradient(90deg, ${debut.accentColor}, transparent)`,
                      }}
                    />

                    <p className="font-serif-accent text-xl text-[#facc15]">
                      {debut.trackTitle}
                    </p>
                    <p className="mt-1 text-xs font-bold tracking-wider text-white/85 uppercase">
                      {debut.year}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                      {debut.details.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: debut.accentColor }}
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {debut.trackId && (
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => onPlayInBar(debut.trackId)}
                        className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold tracking-wider uppercase transition ${
                          isPlaying
                            ? 'border-[#ff1e8a] bg-[#ff1e8a] text-white'
                            : 'border-white/15 bg-white/[0.05] text-white hover:border-white/35 hover:bg-white/12'
                        }`}
                      >
                        <MiniEqualizer
                          active={isPlaying}
                          color={isPlaying ? '#ffffff' : debut.accentColor}
                        />
                        <span>
                          {isPlaying ? 'Playing in Bar' : `${debut.trackLabel} ▶`}
                        </span>
                      </button>
                    </div>
                  )}
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* MORE ICONS: VOICES THAT DEFINE OUR SOUND (PDF Page 8) */}
      <section>
        <SectionHeader
          primary="MORE"
          accent="icons"
          subtitle="Voices that define our sound across the Meet Bros universe."
        />

        <SpotlightCard
          spotlightColor="rgba(255, 30, 138, 0.20)"
          className="relative overflow-hidden p-6 sm:p-8"
        >
          <BorderBeam duration={13} colorFrom="#ff1e8a" colorTo="#facc15" />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Roster: Voices of the Meet Bros Universe */}
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#22d3ee] uppercase">
                Voices of the Meet Bros Universe
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                {MILESTONE_UNIVERSE_VOICES.map((voice) => {
                  const isPlaying = Boolean(
                    voice.trackId && activeTrack?.id === voice.trackId,
                  );
                  const Tag = voice.trackId ? 'button' : 'div';
                  return (
                    <Tag
                      key={voice.name}
                      {...(voice.trackId
                        ? {
                            type: 'button',
                            onClick: () => onPlayInBar(voice.trackId),
                          }
                        : {})}
                      className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left transition ${
                        isPlaying
                          ? 'border-[#ff1e8a] bg-[#ff1e8a]/15 text-white'
                          : voice.trackId
                            ? 'cursor-pointer border-white/12 bg-[#0e0b1a]/85 text-white/90 hover:border-white/35 hover:bg-white/[0.08]'
                            : 'border-white/10 bg-[#0e0b1a]/65 text-white/80'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-semibold">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{
                            backgroundColor: voice.color,
                            boxShadow: `0 0 8px ${voice.color}`,
                          }}
                          aria-hidden="true"
                        />
                        <span>{voice.name}</span>
                      </span>
                      {voice.trackId && (
                        <span className="text-[11px] font-bold text-white/60">
                          {isPlaying ? '♪' : '▶'}
                        </span>
                      )}
                    </Tag>
                  );
                })}
              </div>
            </div>

            {/* Right Neon Arch Callout: Riteish Deshmukh & Arjun Kapoor */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[300px] rounded-t-full rounded-b-[28px] bg-gradient-to-b from-[#facc15] via-[#a855f7] to-[#ff1e8a] p-[2px] shadow-[0_18px_50px_rgba(168,85,247,0.22)]">
                <div className="overflow-hidden rounded-t-full rounded-b-[26px] bg-[#09080f] p-2">
                  <div className="relative grid aspect-[4/3.6] grid-cols-2 gap-[2px] overflow-hidden rounded-t-full rounded-b-[18px] bg-[#0d0a18]">
                    {MILESTONE_SCREEN_ICONS.map((icon) => (
                      <div key={icon.name} className="relative h-full w-full overflow-hidden">
                        <img
                          src={icon.image}
                          alt={icon.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    ))}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09080f] via-[#09080f]/55 to-transparent" />
                  </div>
                  <div className="px-4 pt-4 pb-6 text-center">
                    <span className="rounded-full border border-[#facc15]/40 bg-[#facc15]/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.2em] text-[#fef08a] uppercase">
                      Screen Icons
                    </span>
                    <h3 className="font-display mt-3 text-2xl leading-snug tracking-wide text-white uppercase sm:text-2xl">
                      {MILESTONE_SCREEN_ICONS[0].name}
                      <span className="font-serif-accent mx-2 text-[#ff1e8a] normal-case">
                        &amp;
                      </span>
                      {MILESTONE_SCREEN_ICONS[1].name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">
                      Expanding the Meet Bros universe across Bollywood&apos;s
                      most celebrated on-screen stars and vocalists.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </section>

      <PageNextStep
        eyebrow="Next Chapter"
        title="TROPHY SHELF & HONOURS"
        description="Explore Filmfare, IIFA and TOIFA wins, radial record books, and winning soundtracks."
        ctaLabel="View Awards"
        targetPage="awards"
        onNavigate={onNavigate}
        accentColor="#facc15"
      />
    </PageShell>
  );
}
