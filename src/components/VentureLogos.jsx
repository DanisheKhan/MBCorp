export function MBCorpEmblem() {
  return (
    <img
      src="/logos/mb-corp-gold.png"
      alt="Meet Bros Corp official logo"
      className="h-24 w-auto object-contain"
    />
  );
}

export function VentureLogo({ id }) {
  switch (id) {
    case 'music-direction':
      return (
        <img
          src="/logos/meet-bros-alpha.png"
          alt="Meet Bros Music Direction logo"
          className="h-16 w-auto max-w-[140px] object-contain"
        />
      );
    case 'artist-talent':
      return (
        <img
          src="/logos/atm-white.png"
          alt="Artistic Talent Management logo"
          className="h-16 w-auto max-w-[140px] object-contain"
        />
      );
    case 'mb-academy':
      return (
        <img
          src="/logos/Logo-light-3840px.png"
          alt="MB Music Academy official logo"
          className="h-10 w-auto max-w-[155px] object-contain"
        />
      );
    case 'yantra-films':
      return (
        <div className="flex items-center justify-center rounded-xl bg-white/95 px-4 py-1.5 shadow-sm">
          <img
            src="/logos/yantra-films.png"
            alt="Yantra Films official logo"
            className="h-14 w-auto max-w-[120px] object-contain"
          />
        </div>
      );
    case 'live-101':
    default:
      return (
        <img
          src="/logos/Live101.png"
          alt="Live 101 official logo"
          className="h-16 w-auto object-contain"
        />
      );
  }
}
