import { TextHoverEffect } from './ui/text-hover-effect';

export default function Footer({ hasActiveTrack = false }) {
  return (
    <footer
      className={`relative z-10 mx-auto mt-24 w-full max-w-6xl px-4 transition-[padding] duration-300 sm:mt-32 sm:px-6 lg:px-8 ${
        hasActiveTrack ? 'pb-28' : 'pb-14'
      }`}
    >
      <div className="border-t border-white/10 pt-8 text-center">
        {/* Interactive Text Hover Effect Wordmark */}
        <div className="mx-auto mb-2 flex h-32 w-full max-w-4xl items-center justify-center sm:h-48">
          <TextHoverEffect text="MEET BROS" duration={0.2} viewBox="0 0 440 100" />
        </div>

        <p className="font-serif-accent inline-flex items-center gap-2 text-lg text-white/85 sm:text-xl">
          <span>Music bajta rahe</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-[#ff4da6]"
            aria-hidden="true"
          >
            <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
          </svg>
        </p>
        <p className="mt-2 text-xs tracking-wide text-white/40">
          Meet Bros &middot; Beats Bade Bade &middot; MB Corp Creative Universe
        </p>
      </div>
    </footer>
  );
}
