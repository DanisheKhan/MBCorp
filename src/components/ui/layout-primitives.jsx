import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { BlurText, ShinyText } from './react-bits';

/**
 * Standardized outer page container ensuring identical width, horizontal
 * gutters, top/bottom clearance, and vertical section cadence across all pages.
 */
export function PageShell({ children, className, spaced = true }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-6xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8',
        spaced && 'space-y-24 sm:space-y-32',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Standardized two-tone section/page header matching Meet Bros typography
 * (`Anton` display + italic `Playfair Display` pink accent).
 */
export function SectionHeader({
  primary,
  accent,
  subtitle,
  blurSubtitle = false,
  badge,
  action,
  as = 'h2',
  className,
}) {
  const HeadingTag = as;
  const isPageTitle = as === 'h1';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-10 flex flex-wrap items-end justify-between gap-5 sm:mb-12',
        className,
      )}
    >
      <div className="min-w-0">
        <HeadingTag className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
          <span
            className={cn(
              'font-display tracking-wide text-white uppercase',
              isPageTitle
                ? 'text-5xl sm:text-6xl'
                : 'text-4xl sm:text-5xl',
            )}
          >
            {primary}
          </span>
          {accent && (
            <span
              className={cn(
                'font-serif-accent text-[#ff1e8a]',
                isPageTitle
                  ? 'text-5xl sm:text-6xl'
                  : 'text-4xl sm:text-5xl',
              )}
            >
              {accent}
            </span>
          )}
        </HeadingTag>

        {subtitle && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            {blurSubtitle ? <BlurText text={subtitle} /> : subtitle}
          </p>
        )}
      </div>

      {(badge || action) && (
        <div className="flex flex-wrap items-center gap-3">
          {badge && (
            <span className="rounded-full border border-white/12 bg-[#0b0915]/85 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] uppercase backdrop-blur-md">
              <ShinyText>{badge}</ShinyText>
            </span>
          )}
          {action}
        </div>
      )}
    </motion.div>
  );
}

const PILL_VARIANTS = {
  brand: {
    pill: 'bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] shadow-[0_0_20px_rgba(255,30,138,0.4)]',
    activeText: 'text-white',
  },
  lime: {
    pill: 'bg-[#d9f99d] shadow-[0_0_20px_rgba(217,249,157,0.35)]',
    activeText: 'text-[#09080f]',
  },
  gold: {
    pill: 'bg-[#facc15] shadow-[0_0_20px_rgba(250,204,21,0.35)]',
    activeText: 'text-[#09080f]',
  },
  cyan: {
    pill: 'bg-gradient-to-r from-[#a855f7] to-[#22d3ee] shadow-[0_0_20px_rgba(168,85,247,0.4)]',
    activeText: 'text-white',
  },
};

/**
 * Standardized dark-glass segmented pill tab bar with spring `layoutId` slider.
 */
export function PillTabs({
  items,
  value,
  onChange,
  layoutId,
  variant = 'brand',
  className,
}) {
  const theme = PILL_VARIANTS[variant] ?? PILL_VARIANTS.brand;

  return (
    <div
      className={cn(
        'inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-white/12 bg-[#0b0915]/85 p-1.5 backdrop-blur-md sm:rounded-full',
        className,
      )}
    >
      {items.map((item) => {
        const id = typeof item === 'string' ? item : item.id;
        const label = typeof item === 'string' ? item : item.label;
        const isSelected = value === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={cn(
              'relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm',
              isSelected
                ? theme.activeText
                : 'text-white/65 hover:text-white',
            )}
          >
            {isSelected && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={cn('absolute inset-0 rounded-full', theme.pill)}
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Consistent cross-page continuation strip at the end of inner pages.
 */
export function PageNextStep({
  eyebrow = 'Continue Exploring',
  title,
  description,
  ctaLabel,
  onNavigate,
  targetPage,
  accentColor = '#ff1e8a',
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-white/12 bg-[#0b0915]/85 p-6 backdrop-blur-xl sm:p-8"
    >
      <div>
        <span
          className="text-[11px] font-extrabold tracking-[0.2em] uppercase"
          style={{ color: accentColor }}
        >
          {eyebrow}
        </span>
        <h3 className="font-display mt-1 text-2xl tracking-wide text-white uppercase sm:text-3xl">
          {title}
        </h3>
        {description && (
          <p className="mt-1.5 max-w-xl text-xs text-white/60 sm:text-sm">
            {description}
          </p>
        )}
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => onNavigate(targetPage)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] px-6 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.38)]"
      >
        <span>{ctaLabel}</span>
        <span aria-hidden="true">&rarr;</span>
      </motion.button>
    </motion.section>
  );
}
