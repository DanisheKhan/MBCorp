import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatTrackTime, loadYouTubeIframeAPI } from '../lib/youtubeAudio';
import { MiniEqualizer } from './ui/magic-ui';

export default function MusicBar({
  track,
  onClose,
  onPrevTrack,
  onNextTrack,
  isPlaying,
  onPlayingChange,
  toggleSignal,
}) {
  const playerHostRef = useRef(null);
  const playerRef = useRef(null);
  const initializingRef = useRef(false);
  const disposedRef = useRef(false);
  const readyRef = useRef(false);
  const pendingIdRef = useRef(null);
  const activeVideoIdRef = useRef(null);
  const activeTrackIdRef = useRef(null);
  const onNextRef = useRef(onNextTrack);
  const onPlayingChangeRef = useRef(onPlayingChange);
  const volumeRef = useRef(85);

  const [status, setStatus] = useState('idle'); // idle | loading | playing | paused | error
  const [settledTrackId, setSettledTrackId] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(85);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    onNextRef.current = onNextTrack;
    onPlayingChangeRef.current = onPlayingChange;
  }, [onNextTrack, onPlayingChange]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  const ensurePlayerBooted = useCallback((initialVideoId = null) => {
    const hostEl = playerHostRef.current;
    if (disposedRef.current || initializingRef.current || playerRef.current || !hostEl) return;
    initializingRef.current = true;

    const bootVideoId = pendingIdRef.current ?? initialVideoId;
    if (bootVideoId) {
      pendingIdRef.current = null;
    }

    // Create the iframe manually and wait for `load` so its cross-origin origin
    // (`https://www.youtube-nocookie.com`) commits before `www-widgetapi.js`
    // starts its 250ms `postMessage` polling handshake (preventing DOMWindow origin warnings).
    hostEl.replaceChildren();
    const iframe = document.createElement('iframe');
    iframe.id = 'mb-yt-audio-frame';
    iframe.width = '2';
    iframe.height = '2';
    iframe.title = 'Meet Bros audio engine';
    iframe.allow = 'autoplay; encrypted-media';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.tabIndex = -1;

    const params = new URLSearchParams({
      enablejsapi: '1',
      autoplay: bootVideoId ? '1' : '0',
      controls: '0',
      disablekb: '1',
      fs: '0',
      rel: '0',
      playsinline: '1',
      origin: window.location.origin,
    });
    const embedBase = bootVideoId
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(bootVideoId)}`
      : 'https://www.youtube-nocookie.com/embed/';
    iframe.src = `${embedBase}?${params.toString()}`;

    const iframeLoadedPromise = new Promise((resolve, reject) => {
      iframe.addEventListener('load', () => resolve(iframe), { once: true });
      iframe.addEventListener(
        'error',
        () => reject(new Error('Failed to load YouTube embed frame')),
        { once: true },
      );
    });

    hostEl.appendChild(iframe);

    Promise.all([loadYouTubeIframeAPI(), iframeLoadedPromise])
      .then(([YT, loadedIframe]) => {
        if (disposedRef.current || !loadedIframe.isConnected || playerRef.current) return;

        playerRef.current = new YT.Player(loadedIframe, {
          host: 'https://www.youtube-nocookie.com',
          events: {
            onReady: (event) => {
              if (disposedRef.current) return;
              readyRef.current = true;
              event.target.setVolume(volumeRef.current);

              const pendingAfterBoot = pendingIdRef.current;
              pendingIdRef.current = null;

              if (pendingAfterBoot && pendingAfterBoot !== bootVideoId) {
                event.target.unMute();
                event.target.loadVideoById(pendingAfterBoot);
              } else if (bootVideoId) {
                event.target.unMute();
                const YTState = window.YT?.PlayerState;
                const state = event.target.getPlayerState?.();
                if (YTState && state !== YTState.PLAYING && state !== YTState.BUFFERING) {
                  event.target.playVideo();
                }
              }
            },
            onStateChange: (event) => {
              if (disposedRef.current) return;
              const YTState = window.YT?.PlayerState;
              if (!YTState) return;

              const currentTrackId = activeTrackIdRef.current;
              if (event.data === YTState.UNSTARTED) {
                setStatus('loading');
                setCurrentTime(0);
                setDuration(0);
              } else if (event.data === YTState.PLAYING) {
                setSettledTrackId(currentTrackId);
                setStatus('playing');
                onPlayingChangeRef.current?.(true);
                const total = event.target.getDuration?.() ?? 0;
                if (total > 0) setDuration(total);
              } else if (event.data === YTState.BUFFERING) {
                setStatus('loading');
              } else if (event.data === YTState.CUED) {
                if (activeVideoIdRef.current) {
                  event.target.unMute();
                  event.target.playVideo();
                }
              } else if (event.data === YTState.PAUSED) {
                setSettledTrackId(currentTrackId);
                setStatus('paused');
                onPlayingChangeRef.current?.(false);
              } else if (event.data === YTState.ENDED) {
                onPlayingChangeRef.current?.(false);
                onNextRef.current?.();
              }
            },
            onError: () => {
              if (disposedRef.current) return;
              setSettledTrackId(activeTrackIdRef.current);
              setStatus('error');
              onPlayingChangeRef.current?.(false);
            },
          },
        });
      })
      .catch(() => {
        if (disposedRef.current) return;
        initializingRef.current = false;
        setSettledTrackId(activeTrackIdRef.current);
        setStatus('error');
        onPlayingChangeRef.current?.(false);
      });
  }, []);

  // Pre-warm the YouTube IFrame API + shell player during browser idle so first track tap plays immediately
  useEffect(() => {
    disposedRef.current = false;
    const hostEl = playerHostRef.current;
    let idleHandle = null;
    let timeoutHandle = null;

    const warmUp = () => {
      ensurePlayerBooted(null);
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(warmUp, { timeout: 900 });
    } else {
      timeoutHandle = window.setTimeout(warmUp, 350);
    }

    return () => {
      disposedRef.current = true;
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
      if (playerRef.current?.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
      hostEl?.replaceChildren();
      initializingRef.current = false;
      readyRef.current = false;
    };
  }, [ensurePlayerBooted]);

  // Switch active video immediately whenever track changes
  useEffect(() => {
    const videoId = track?.youtubeId ?? null;
    activeTrackIdRef.current = track?.id ?? null;

    if (activeVideoIdRef.current === videoId) return;
    activeVideoIdRef.current = videoId;

    const player = playerRef.current;
    if (!videoId) {
      pendingIdRef.current = null;
      if (readyRef.current && player?.stopVideo) {
        player.stopVideo();
      }
      onPlayingChangeRef.current?.(false);
      return;
    }

    if (readyRef.current && player?.loadVideoById) {
      player.unMute();
      player.setVolume(volumeRef.current);
      player.loadVideoById(videoId);
      return;
    }

    pendingIdRef.current = videoId;
    ensurePlayerBooted(videoId);
  }, [track, ensurePlayerBooted]);

  // Support external Play/Pause toggle (e.g., tapping active vinyl in The Crate)
  useEffect(() => {
    if (!toggleSignal || !readyRef.current || !playerRef.current) return;
    const player = playerRef.current;
    const YTState = window.YT?.PlayerState;
    const state = player.getPlayerState?.();
    if (YTState && state === YTState.PLAYING) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }, [toggleSignal]);

  // Poll live playback time only while audio is actively playing
  useEffect(() => {
    if (!track || !isPlaying) return undefined;
    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!readyRef.current || !player) return;
      const cur = player.getCurrentTime?.() ?? 0;
      const dur = player.getDuration?.() ?? 0;
      setCurrentTime(cur);
      if (dur > 0) setDuration(dur);
    }, 350);

    return () => window.clearInterval(timer);
  }, [track, isPlaying]);

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!readyRef.current || !player) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      if (status === 'error' && track?.youtubeId) {
        player.loadVideoById(track.youtubeId);
      }
      player.playVideo();
    }
  };

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (readyRef.current && playerRef.current?.seekTo) {
      playerRef.current.seekTo(nextTime, true);
    }
  };

  const handleVolumeChange = (e) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
    if (readyRef.current && playerRef.current) {
      if (nextVol === 0) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(nextVol);
      }
    }
  };

  const handleToggleMute = () => {
    const player = playerRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (readyRef.current && player) {
      if (nextMuted) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(volume || 80);
      }
    }
  };

  const handleClose = () => {
    if (readyRef.current && playerRef.current?.stopVideo) {
      playerRef.current.stopVideo();
    }
    setCurrentTime(0);
    setDuration(0);
    setSettledTrackId(null);
    setStatus('idle');
    onPlayingChange?.(false);
    onClose();
  };

  const isSwitchingOrBooting = Boolean(track?.id) && settledTrackId !== track.id;
  const effectiveStatus =
    status === 'error' && settledTrackId === track?.id
      ? 'error'
      : isSwitchingOrBooting
        ? 'loading'
        : status;
  const displayTime = isSwitchingOrBooting ? 0 : currentTime;
  const displayDuration = isSwitchingOrBooting ? 0 : duration;
  const progressPct =
    displayDuration > 0 ? Math.min(100, (displayTime / displayDuration) * 100) : 0;

  return (
    <>
      {/* In-viewport 2x2 near-transparent host prevents Chromium offscreen iframe throttling */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 h-[2px] w-[2px] overflow-hidden opacity-[0.01]"
      >
        <div ref={playerHostRef} />
      </div>

      {/* Floating Audio Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-5 sm:px-4">
        <AnimatePresence>
          {track && (
            <motion.div
              key="music-bar-dock"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="pointer-events-auto relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/18 bg-[#0b0915]/92 px-4 py-3 shadow-[0_18px_55px_rgba(0,0,0,0.78),0_0_35px_rgba(255,30,138,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl sm:px-5"
            >
              {/* Top Neon Hairline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#ff1e8a] to-transparent"
              />

              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-4">
                {/* Left: Spinning Mini Vinyl + Crossfading Track Details */}
                <div className="min-w-0 justify-self-start w-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={track.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <div
                        className={`vinyl-surface relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 ${
                          isPlaying ? 'animate-vinyl-spin' : ''
                        }`}
                        style={{
                          '--vinyl-duration': '3s',
                          boxShadow: isPlaying ? `0 0 18px ${track.glow}` : undefined,
                        }}
                      >
                        <span
                          className="relative flex h-5 w-5 items-center justify-center overflow-hidden rounded-full border"
                          style={{
                            backgroundColor: track.color,
                            borderColor: track.color,
                          }}
                        >
                          {(track.cover || track.youtubeId) && (
                            <img
                              src={
                                track.cover ||
                                `https://i.ytimg.com/vi/${track.youtubeId}/mqdefault.jpg`
                              }
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                          <span className="absolute h-1.5 w-1.5 rounded-full bg-[#09080f]" />
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-bold text-white sm:text-base">
                            {track.displayTitle}
                          </p>
                          <MiniEqualizer active={isPlaying} color={track.color} />
                        </div>
                        <p className="truncate text-[11px] text-white/60">
                          {effectiveStatus === 'error'
                            ? 'Embed blocked — tap YouTube ↗'
                            : effectiveStatus === 'loading'
                              ? 'Starting audio...'
                              : `${track.subtitle} · Meet Bros`}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Center: Transport Controls */}
                <div className="flex items-center justify-self-center gap-1.5">
                  <button
                    type="button"
                    onClick={onPrevTrack}
                    aria-label="Previous track"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
                    </svg>
                  </button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause song' : 'Play song'}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] text-white shadow-[0_0_20px_rgba(255,30,138,0.45)]"
                  >
                    {isPlaying ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                      </svg>
                    ) : effectiveStatus === 'loading' ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="animate-spin">
                        <circle cx="12" cy="12" r="9" className="opacity-25" />
                        <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="translate-x-[1px]">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </motion.button>

                  <button
                    type="button"
                    onClick={onNextTrack}
                    aria-label="Next track"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M16 6h2v12h-2zm-1.5 6L6 6v12z" />
                    </svg>
                  </button>
                </div>

                {/* Right: Volume + YouTube Link + Close */}
                <div className="col-span-2 flex items-center justify-end gap-2 sm:col-span-1 sm:justify-self-end">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleToggleMute}
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                    >
                      {isMuted || volume === 0 ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      aria-label="Audio volume"
                      className="hidden h-1 w-16 cursor-pointer accent-[#ff1e8a] sm:block"
                    />
                  </div>

                  <a
                    href={track.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open track on YouTube"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-bold text-white/90 transition hover:border-white/35 hover:bg-white/15"
                  >
                    <span>YouTube</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Stop and close player"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Interactive Progress Scrub Bar */}
              <div className="mt-2.5 flex items-center gap-2.5">
                <span className="w-9 text-[10px] font-semibold tabular-nums text-white/55">
                  {formatTrackTime(displayTime)}
                </span>
                <div className="relative flex flex-1 items-center">
                  <div className="pointer-events-none h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-[width] duration-200"
                      style={{
                        width: `${progressPct}%`,
                        background: `linear-gradient(90deg, #ff1e8a, ${track.color}, #22d3ee)`,
                      }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={displayDuration || 100}
                    step={0.5}
                    value={Math.min(displayTime, displayDuration || 100)}
                    onChange={handleSeek}
                    aria-label="Seek audio position"
                    className="absolute inset-0 h-4 w-full cursor-pointer opacity-0"
                  />
                </div>
                <span className="w-9 text-right text-[10px] font-semibold tabular-nums text-white/55">
                  {formatTrackTime(displayDuration)}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
