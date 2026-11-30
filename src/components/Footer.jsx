export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto mt-16 w-full max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
      <div className="border-t border-white/10 pt-10 text-center">
        <p className="font-serif-accent inline-flex items-center gap-2 text-lg text-white/85 sm:text-xl">
          <span>Music bajta rahe</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-white/90"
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
