import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ALL_CRATE_TRACKS,
  CRATE_CATEGORIES,
  CRATE_TRACKS,
  FEATURED_ALBUMS,
} from '../data/siteData';
import IconicCollabs from '../components/IconicCollabs';
import { InfiniteMovingCards } from '../components/ui/aceternity-cards';
import { MiniEqualizer } from '../components/ui/magic-ui';
import { PageNextStep, PageShell, PillTabs, SectionHeader } from '../components/ui/layout-primitives';

const ALL_TAB = 'All Songs';
const INITIAL_VISIBLE_TRACKS = 8;
const LOAD_MORE_STEP = 10;
const FILTER_TABS = [
  { id: ALL_TAB, label: `All Songs (${ALL_CRATE_TRACKS.length})` },
  ...CRATE_CATEGORIES.map((category) => ({
    id: category,
    label: category,
  })),
];

function findTrackById(trackId) {
  return ALL_CRATE_TRACKS.find((track) => track.id === trackId) ?? null;
}

function SongCoverImage({ track, fallbackClassName = 'text-base' }) {
  const [hasError, setHasError] = useState(false);
  const coverUrl =
    track.cover ||
    (track.youtubeId
      ? `https://i.ytimg.com/vi/${track.youtubeId}/mqdefault.jpg`
      : null);

  if (!coverUrl || hasError) {
    return (
      <span className={`font-display text-[#09080f] ${fallbackClassName}`}>
        {track.letter}
      </span>
    );
  }

  return (
    <img
      src={coverUrl}
      alt={track.displayTitle || track.title}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover"
    />
  );
}

function TurntablePlatter({ track, isPlaying, isSelected, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        isPlaying
          ? `Pause ${track.displayTitle}`
          : `Play ${track.displayTitle}`
      }
      className="group relative mx-auto flex w-full max-w-[250px] cursor-pointer items-center justify-center p-3 focus:outline-none sm:max-w-[270px]"
    >
      {/* Ambient neon halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-2 rounded-full blur-3xl transition-opacity duration-500 ${
          isPlaying ? 'opacity-85' : isSelected ? 'opacity-65' : 'opacity-40 group-hover:opacity-70'
        }`}
        style={{ backgroundColor: track.glow }}
      />

      {/* Pulse ring when playing */}
      {isPlaying && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.55, scale: 0.96 }}
          animate={{ opacity: [0.55, 0, 0.55], scale: [0.97, 1.1, 0.97] }}
          transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-1 rounded-full border-2"
          style={{ borderColor: track.color }}
        />
      )}

      {/* Turntable Tonearm Needle */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          rotate: isPlaying ? 6 : isSelected ? 2 : -24,
          opacity: isSelected ? 1 : 0.6,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        style={{ transformOrigin: '82% 14%' }}
        className="pointer-events-none absolute -top-1 -right-1 z-20 h-16 w-16 sm:h-20 sm:w-20"
      >
        <svg viewBox="0 0 64 64" fill="none" className="h-full w-full drop-shadow-md">
          <circle cx="52" cy="10" r="4.5" fill="#e4e4e7" stroke="#18181b" strokeWidth="1.5" />
          <path
            d="M52 14L44 38L32 48"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="26"
            y="45"
            width="8"
            height="5"
            rx="1.5"
            transform="rotate(-38 26 45)"
            fill={track.color}
          />
        </svg>
      </motion.div>

      {/* Spinning Vinyl Disc */}
      <motion.div
        animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
        transition={
          isPlaying
            ? { rotate: { repeat: Infinity, duration: 3.8, ease: 'linear' } }
            : { type: 'spring', stiffness: 220, damping: 22 }
        }
        whileHover={{ scale: 1.03 }}
        className="vinyl-surface relative flex aspect-square w-full items-center justify-center rounded-full"
        style={{
          boxShadow: `0 0 0 1.5px ${track.color}66, 0 18px 42px rgba(0,0,0,0.75)`,
        }}
      >
        <div className="pointer-events-none absolute inset-4 rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute inset-9 rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute inset-14 rounded-full border border-white/[0.05]" />

        {/* Center Cover Photo Label */}
        <div
          className="relative flex h-[45%] w-[45%] items-center justify-center overflow-hidden rounded-full border-2 shadow-inner"
          style={{
            backgroundColor: track.color,
            borderColor: track.color,
          }}
        >
          <SongCoverImage track={track} fallbackClassName="text-2xl" />
          <span className="pointer-events-none absolute h-3 w-3 rounded-full border border-white/40 bg-[#09080f] shadow" />
        </div>
      </motion.div>
    </button>
  );
}

export default function MusicPage({
  activeTrack,
  isAudioPlaying = false,
  onSelectTrack,
  activeCategory = 'Top Hits',
  onSelectCategory,
  onPlayInBar,
  onNavigate,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const categoryTracks = useMemo(() => {
    if (activeCategory === ALL_TAB) return ALL_CRATE_TRACKS;
    return CRATE_TRACKS[activeCategory] || CRATE_TRACKS['Top Hits'];
  }, [activeCategory]);

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categoryTracks;
    return categoryTracks.filter(
      (track) =>
        track.displayTitle?.toLowerCase().includes(q) ||
        track.subtitle?.toLowerCase().includes(q) ||
        track.artists?.toLowerCase().includes(q) ||
        track.label?.toLowerCase().includes(q) ||
        track.year?.toLowerCase().includes(q),
    );
  }, [categoryTracks, searchQuery]);

  const filterKey = `${activeCategory}::${searchQuery.trim()}`;
  const [pagination, setPagination] = useState({
    filterKey,
    count: INITIAL_VISIBLE_TRACKS,
  });
  const visibleCount =
    pagination.filterKey === filterKey
      ? pagination.count
      : INITIAL_VISIBLE_TRACKS;
  const visibleTracks = filteredTracks.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredTracks.length - visibleTracks.length);

  const spotlightTrack = activeTrack ?? CRATE_TRACKS['Top Hits'][0];
  const isSpotlightSelected = activeTrack?.id === spotlightTrack.id;
  const isSpotlightPlaying = isSpotlightSelected && isAudioPlaying;

  const setActiveCategory = (category) => onSelectCategory?.(category);

  const handleStepInView = (delta) => {
    const pool = filteredTracks.length > 0 ? filteredTracks : ALL_CRATE_TRACKS;
    const currentIdx = pool.findIndex((t) => t.id === spotlightTrack.id);
    const nextIdx =
      currentIdx === -1 ? 0 : (currentIdx + delta + pool.length) % pool.length;
    onSelectTrack(pool[nextIdx]);
  };

  const handleShufflePlay = () => {
    const pool = ALL_CRATE_TRACKS.filter((t) => t.id !== spotlightTrack.id);
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onSelectTrack(pick);
  };

  return (
    <PageShell>
      {/* SECTION 1: INTERACTIVE TURNTABLE DECK */}
      <section>
        <SectionHeader
          as="h1"
          primary="THE"
          accent="music"
          subtitle="Stream Meet Bros' Bollywood blockbusters, indie releases, and club remixes directly on the site."
          className="mb-8"
        />

        <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#0e0b19]/95 via-[#09080f]/95 to-[#0b0915]/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full opacity-35 blur-3xl transition-colors duration-500"
            style={{ backgroundColor: spotlightTrack.color }}
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            {/* Left: Single Signature Vinyl Turntable */}
            <div className="lg:col-span-4">
              <TurntablePlatter
                track={spotlightTrack}
                isPlaying={isSpotlightPlaying}
                isSelected={isSpotlightSelected}
                onToggle={() => onSelectTrack(spotlightTrack)}
              />
            </div>

            {/* Right: Track Sheet & Transport */}
            <div className="flex flex-col justify-between lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-extrabold tracking-[0.18em] uppercase"
                    style={{
                      borderColor: `${spotlightTrack.color}66`,
                      backgroundColor: `${spotlightTrack.color}1a`,
                      color: spotlightTrack.color,
                    }}
                  >
                    <MiniEqualizer
                      active={isSpotlightPlaying}
                      color={spotlightTrack.color}
                    />
                    <span>
                      {isSpotlightPlaying
                        ? 'Now Playing'
                        : isSpotlightSelected
                          ? 'Paused'
                          : 'Featured Track'}
                    </span>
                  </span>

                  {spotlightTrack.year && (
                    <span className="text-xs font-semibold tracking-widest text-white/50 uppercase">
                      {spotlightTrack.year}
                    </span>
                  )}
                  {spotlightTrack.label && (
                    <span className="text-xs font-semibold text-white/50">
                      &middot; {spotlightTrack.label}
                    </span>
                  )}
                </div>

                <h2 className="font-display mt-3 text-3xl tracking-wide text-white uppercase sm:text-5xl">
                  {spotlightTrack.displayTitle}
                </h2>
                <p className="mt-1 text-sm font-medium text-white/65 sm:text-base">
                  {spotlightTrack.subtitle}
                </p>
              </div>

              {/* Minimal Typographic Credits Row (No nested box cards) */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-white/10 py-4 sm:grid-cols-3 sm:gap-6">
                <div>
                  <div className="text-[10px] font-bold tracking-[0.18em] text-white/45 uppercase">
                    Vocalists &amp; Featured
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white/90 sm:text-sm">
                    {spotlightTrack.artists || 'Meet Bros'}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.18em] text-white/45 uppercase">
                    Music Direction
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white/90 sm:text-sm">
                    {spotlightTrack.composer || 'Meet Bros'}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.18em] text-white/45 uppercase">
                    Record Label
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white/90 sm:text-sm">
                    {spotlightTrack.label || 'T-Series'}
                  </div>
                </div>

                {(remainingCount > 0 || visibleCount > INITIAL_VISIBLE_TRACKS) && (
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-6">
                    {remainingCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setPagination({
                            filterKey,
                            count: visibleCount + LOAD_MORE_STEP,
                          })
                        }
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-6 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase transition hover:border-[#ff1e8a]/60 hover:bg-[#ff1e8a]/15"
                      >
                        <span>Load More</span>
                        <span className="text-white/55">
                          ({remainingCount} remaining)
                        </span>
                      </button>
                    )}

                    {visibleCount > INITIAL_VISIBLE_TRACKS && (
                      <button
                        type="button"
                        onClick={() =>
                          setPagination({
                            filterKey,
                            count: INITIAL_VISIBLE_TRACKS,
                          })
                        }
                        className="cursor-pointer rounded-full border border-white/12 bg-transparent px-5 py-2.5 text-xs font-bold tracking-wider text-white/65 uppercase transition hover:border-white/30 hover:text-white"
                      >
                        Show Less
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Transport Controls */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelectTrack(spotlightTrack)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.35)]"
                >
                  <span>
                    {isSpotlightPlaying
                      ? 'Pause'
                      : isSpotlightSelected
                        ? 'Resume'
                        : 'Play Track'}
                  </span>
                  <span aria-hidden="true">{isSpotlightPlaying ? '❚❚' : '▶'}</span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => handleStepInView(-1)}
                  className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-white/85 transition hover:border-white/35 hover:bg-white/[0.08]"
                >
                  &larr; Prev
                </button>

                <button
                  type="button"
                  onClick={() => handleStepInView(1)}
                  className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-white/85 transition hover:border-white/35 hover:bg-white/[0.08]"
                >
                  Next &rarr;
                </button>

                <button
                  type="button"
                  onClick={handleShufflePlay}
                  className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-white/85 transition hover:border-white/35 hover:bg-white/[0.08]"
                >
                  Shuffle
                </button>

                <a
                  href={spotlightTrack.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-white/85 transition hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span>YouTube</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CLEAN BORDERLESS TRACKLIST */}
      <section>
        <SectionHeader
          primary="DISCOGRAPHY"
          accent="catalog"
          subtitle="Browse by category or search across all 53 tracks. Click any song to load it onto the turntable."
          action={
            <div className="relative w-full sm:w-72">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search song, film, singer, year..."
                aria-label="Search Meet Bros songs"
                className="w-full rounded-full border border-white/15 bg-[#0b0915]/90 px-4 py-2.5 pr-9 text-xs text-white placeholder:text-white/40 focus:border-[#ff1e8a]/65 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs text-white/50 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <PillTabs
            layoutId="crate-category-pill"
            variant="lime"
            value={activeCategory}
            onChange={setActiveCategory}
            items={FILTER_TABS}
          />
          <span className="text-xs font-semibold tracking-wider text-white/45 uppercase">
            Showing {visibleTracks.length} of {filteredTracks.length}
          </span>
        </div>

        {/* Borderless Tracklist Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${searchQuery}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-8"
          >
            {filteredTracks.length === 0 ? (
              <div className="border-y border-white/10 py-12 text-center">
                <p className="text-sm font-semibold text-white/75">
                  No tracks matched &ldquo;{searchQuery}&rdquo; in {activeCategory}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory(ALL_TAB);
                  }}
                  className="mt-3 cursor-pointer rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-xs font-bold text-white hover:bg-white/15"
                >
                  Show All {ALL_CRATE_TRACKS.length} Songs
                </button>
              </div>
            ) : (
              <div>
                {/* Table Header (Desktop) */}
                <div className="hidden grid-cols-[44px_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.2fr)_110px] items-center gap-4 border-b border-white/12 px-3 pb-3 text-[10px] font-extrabold tracking-[0.18em] text-white/40 uppercase md:grid">
                  <span>#</span>
                  <span>Title</span>
                  <span>Film / Release</span>
                  <span>Vocalists</span>
                  <span className="text-right">Play</span>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {visibleTracks.map((track, idx) => {
                    const isSelected = activeTrack?.id === track.id;
                    const isPlaying = isSelected && isAudioPlaying;

                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => onSelectTrack(track)}
                        className={`group grid w-full cursor-pointer grid-cols-[34px_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors sm:px-3 md:grid-cols-[44px_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.2fr)_110px] md:gap-4 ${
                          isSelected
                            ? 'bg-[#ff1e8a]/[0.09]'
                            : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex items-center justify-center">
                          {isPlaying ? (
                            <MiniEqualizer active color={track.color} />
                          ) : (
                            <span
                              className="font-display text-sm tabular-nums transition-colors group-hover:text-white"
                              style={{
                                color: isSelected ? track.color : 'rgba(255,255,255,0.4)',
                              }}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          )}
                        </div>

                        <div className="flex min-w-0 items-center gap-3.5">
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#120e22] ring-1 ring-white/12 transition-transform duration-200 group-hover:scale-105">
                            <SongCoverImage track={track} fallbackClassName="text-base" />
                            <div
                              className={`absolute inset-0 flex items-center justify-center bg-black/45 transition-opacity ${
                                isSelected
                                  ? 'opacity-100'
                                  : 'opacity-0 group-hover:opacity-100'
                              }`}
                            >
                              <span className="text-xs text-white">
                                {isPlaying ? '❚❚' : '▶'}
                              </span>
                            </div>
                          </div>

                          <div className="min-w-0">
                            <div
                              className="truncate text-sm font-bold transition-colors sm:text-[15px]"
                              style={{
                                color: isSelected ? track.color : '#ffffff',
                              }}
                            >
                              {track.displayTitle}
                            </div>
                            <div className="truncate text-xs text-white/50 md:hidden">
                              {track.subtitle}
                            </div>
                            <div className="hidden truncate text-[11px] text-white/40 md:block">
                              {track.composer || 'Meet Bros'}
                            </div>
                          </div>
                        </div>

                        <div className="hidden min-w-0 md:block">
                          <div className="truncate text-xs font-medium text-white/80">
                            {track.subtitle}
                          </div>
                          <div className="truncate text-[11px] text-white/40">
                            {track.label || 'T-Series'}
                          </div>
                        </div>

                        <div className="hidden min-w-0 truncate text-xs text-white/60 md:block">
                          {track.artists || track.composer}
                        </div>

                        <div className="flex justify-end">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase transition ${
                              isSelected
                                ? 'bg-[#ff1e8a]/20 text-white'
                                : 'text-white/55 group-hover:bg-white/[0.08] group-hover:text-white'
                            }`}
                          >
                            {isPlaying
                              ? 'Playing'
                              : isSelected
                                ? 'Paused'
                                : 'Play ▶'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {(remainingCount > 0 || visibleCount > INITIAL_VISIBLE_TRACKS) && (
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-6">
                    {remainingCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setPagination({
                            filterKey,
                            count: visibleCount + LOAD_MORE_STEP,
                          })
                        }
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-6 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase transition hover:border-[#ff1e8a]/60 hover:bg-[#ff1e8a]/15"
                      >
                        <span>Load More</span>
                        <span className="text-white/55">
                          ({remainingCount} remaining)
                        </span>
                      </button>
                    )}

                    {visibleCount > INITIAL_VISIBLE_TRACKS && (
                      <button
                        type="button"
                        onClick={() =>
                          setPagination({
                            filterKey,
                            count: INITIAL_VISIBLE_TRACKS,
                          })
                        }
                        className="cursor-pointer rounded-full border border-white/12 bg-transparent px-5 py-2.5 text-xs font-bold tracking-wider text-white/65 uppercase transition hover:border-white/30 hover:text-white"
                      >
                        Show Less
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* SECTION 3: INFINITE SCROLLING SOUNDTRACK ALBUM REEL */}
      <section>
        <SectionHeader
          primary="LANDMARK"
          accent="soundtracks"
          subtitle="Signature Bollywood film albums composed by Meet Bros. Hover to pause the reel or select any release to spin its lead anthem."
        />

        <InfiniteMovingCards
          items={FEATURED_ALBUMS}
          itemClassName="w-[240px] sm:w-[270px]"
          renderItem={(album) => {
            const isPlaying = activeTrack?.id === album.trackId && isAudioPlaying;
            const linkedTrack = findTrackById(album.trackId);

            return (
              <button
                type="button"
                onClick={() => linkedTrack && onSelectTrack(linkedTrack)}
                className="group flex h-full w-full cursor-pointer flex-col text-left focus:outline-none"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0b0915] ring-1 ring-white/12 transition-all duration-300 group-hover:-translate-y-1 group-hover:ring-white/35">
                  <img
                    src={album.cover}
                    alt={`${album.film} soundtrack`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06050a]/85 via-transparent to-transparent" />
                  <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-extrabold tracking-widest uppercase"
                      style={{ color: album.accent }}
                    >
                      {album.year} &middot; {album.label}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-[10px] text-white backdrop-blur-md transition group-hover:bg-[#ff1e8a]">
                      {isPlaying ? '♪' : '▶'}
                    </span>
                  </div>
                </div>

                <h3 className="font-display mt-3 truncate text-xl tracking-wide text-white uppercase transition-colors group-hover:text-[#ff85c0]">
                  {album.film}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-white/60">
                  {album.tracks}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-white/40">
                  {album.honour}
                </p>
              </button>
            );
          }}
        />
      </section>

      {/* SECTION 4: ICONIC COLLABS — INFINITE MOVING CARDS */}
      <IconicCollabs activeTrack={activeTrack} onPlayInBar={onPlayInBar} />

      <PageNextStep
        eyebrow="Next Chapter"
        title="OUR ICONIC MILESTONES"
        description="Explore stories across cinema, spirituality, and public life — from Salman Khan and Sadhguru to debut launches."
        ctaLabel="View Milestones"
        targetPage="milestone"
        onNavigate={onNavigate}
        accentColor="#4ade80"
      />
    </PageShell>
  );
}
