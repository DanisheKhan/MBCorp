export function MBCorpEmblem() {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5">
      <svg
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_14px_rgba(255,30,138,0.5)]"
      >
        <defs>
          <linearGradient id="mbCorpGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff1e8a" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="12"
          stroke="url(#mbCorpGrad)"
          strokeWidth="2"
          fill="rgba(255,255,255,0.03)"
        />
        <path
          d="M12 31V17L18.5 25L25 17V31"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 17H33.5C35.7 17 37.2 18.2 37.2 20.1C37.2 21.7 36.1 22.8 34.6 23.2C36.4 23.6 37.6 24.9 37.6 26.8C37.6 29.1 35.8 31 33.2 31H29V17Z"
          stroke="url(#mbCorpGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[10px] font-semibold tracking-[0.28em] text-white/55 uppercase">
        MB CORP
      </span>
    </div>
  );
}

export function VentureLogo({ id }) {
  switch (id) {
    case 'music-direction':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="14" stroke="#ff1e8a" strokeWidth="1.75" strokeOpacity="0.8" />
          <path
            d="M14 23V13.5L23 11.5V21"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12.5" cy="23" r="2.2" fill="#ff1e8a" />
          <circle cx="21.5" cy="21" r="2.2" fill="#ff1e8a" />
        </svg>
      );
    case 'artist-talent':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path
            d="M18 6L21.1 13.8L29.5 14.5L23.1 20L25.1 28.2L18 23.8L10.9 28.2L12.9 20L6.5 14.5L14.9 13.8L18 6Z"
            stroke="#60a5fa"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="rgba(96,165,250,0.12)"
          />
        </svg>
      );
    case 'mb-academy':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path
            d="M6 15L18 9L30 15L18 21L6 15Z"
            stroke="#a855f7"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="rgba(168,85,247,0.12)"
          />
          <path
            d="M11 18V24.5C11 24.5 14 27 18 27C22 27 25 24.5 25 24.5V18"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'yantra-films':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect
            x="6"
            y="8"
            width="24"
            height="20"
            rx="4"
            stroke="#f59e0b"
            strokeWidth="1.8"
            fill="rgba(245,158,11,0.1)"
          />
          <path d="M15 14L23 18L15 22V14Z" fill="#f59e0b" />
        </svg>
      );
    case 'live-101':
    default:
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="8" y="13" width="3" height="10" rx="1.5" fill="#22d3ee" />
          <rect x="13.5" y="9" width="3" height="18" rx="1.5" fill="#ffffff" />
          <rect x="19" y="11" width="3" height="14" rx="1.5" fill="#22d3ee" />
          <rect x="24.5" y="14" width="3" height="8" rx="1.5" fill="#a855f7" />
        </svg>
      );
  }
}
