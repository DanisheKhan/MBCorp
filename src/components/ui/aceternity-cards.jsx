import { createContext, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

const HoverGridContext = createContext({
  hoveredIdx: null,
  setHoveredIdx: () => {},
  layoutId: 'aceternity-hover-pill',
});

/**
 * Aceternity UI-style hover container that coordinates a shared spring-gliding
 * backdrop (`layoutId`) across all child HoverEffectCard items.
 */
export function HoverEffectGrid({
  layoutId = 'aceternity-hover-pill',
  className,
  children,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <HoverGridContext.Provider value={{ hoveredIdx, setHoveredIdx, layoutId }}>
      <div onMouseLeave={() => setHoveredIdx(null)} className={className}>
        {children}
      </div>
    </HoverGridContext.Provider>
  );
}

/**
 * Interactive card item inside HoverEffectGrid with gliding neon backdrop,
 * pointer spotlight, spring lift, and animated accent bar.
 */
export function HoverEffectCard({
  index,
  accentColor = '#facc15',
  className,
  cardClassName,
  onClick,
  children,
  initial = { opacity: 0, y: 18 },
  whileInView = { opacity: 1, y: 0 },
  delay = 0,
}) {
  const { hoveredIdx, setHoveredIdx, layoutId } = useContext(HoverGridContext);
  const isHovered = hoveredIdx === index;
  const spotRef = useRef(null);
  const Tag = onClick ? motion.button : motion.div;

  return (
    <div
      onMouseEnter={() => setHoveredIdx(index)}
      className={cn('relative p-1', className)}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.span
            layoutId={layoutId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.16 } }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[22px]"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${accentColor}26, ${accentColor}0d 70%, transparent)`,
              boxShadow: `0 0 28px ${accentColor}26`,
            }}
          />
        )}
      </AnimatePresence>

      <Tag
        {...(onClick ? { type: 'button', onClick } : {})}
        initial={initial}
        whileInView={whileInView}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -5, scale: 1.015 }}
        whileTap={onClick ? { scale: 0.98 } : undefined}
        onMouseMove={(e) => {
          if (!spotRef.current) return;
          const rect = e.currentTarget.getBoundingClientRect();
          spotRef.current.style.setProperty('--cx', `${e.clientX - rect.left}px`);
          spotRef.current.style.setProperty('--cy', `${e.clientY - rect.top}px`);
        }}
        className={cn(
          'group relative z-10 flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-[#0b0915]/92 text-left transition-[border-color,box-shadow,background-color] duration-300',
          onClick && 'cursor-pointer',
          cardClassName,
        )}
        style={{
          borderColor: isHovered ? `${accentColor}b8` : 'rgba(255,255,255,0.11)',
          boxShadow: isHovered
            ? `0 12px 30px -10px rgba(0,0,0,0.8), 0 0 24px ${accentColor}30`
            : 'none',
        }}
      >
        {/* Subtle cursor radial spotlight (CSS variable driven, zero re-renders) */}
        <span
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(240px circle at var(--cx, 50%) var(--cy, 50%), ${accentColor}22, transparent 70%)`,
          }}
        />

        {/* Animated bottom neon sweep line */}
        <motion.span
          aria-hidden="true"
          animate={{ scaleX: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentColor}, #ffffff, ${accentColor}, transparent)`,
          }}
        />

        <div className="relative z-10 h-full w-full">
          {typeof children === 'function' ? children({ isHovered }) : children}
        </div>
      </Tag>
    </div>
  );
}

/**
 * Aceternity UI-style focus card grid where hovering illuminates the active
 * card while subtly softening sibling cards.
 */
export function FocusCards({ items, renderCard, className }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className={cn('grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4', className)}>
      {items.map((item, idx) => {
        const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
        const isFocused = hoveredIdx === idx;
        return (
          <div
            key={item.id}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className={cn(
              'transition-all duration-300 ease-out',
              isDimmed && 'scale-[0.98] opacity-55 blur-[1px]',
              isFocused && 'scale-[1.01]',
            )}
          >
            {renderCard(item, { isFocused, isDimmed, index: idx })}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Aceternity UI-style spring-physics hovering tooltip row for collaborator chips.
 */
export function AnimatedTooltip({ items, onSelect }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const x = useMotionValue(0);
  const rotate = useSpring(useTransform(x, [-80, 80], [-22, 22]), {
    stiffness: 180,
    damping: 14,
  });
  const translateX = useSpring(useTransform(x, [-80, 80], [-24, 24]), {
    stiffness: 180,
    damping: 14,
  });

  const handleMouseMove = (event) => {
    const halfWidth = event.currentTarget.offsetWidth / 2;
    x.set(event.nativeEvent.offsetX - halfWidth);
  };

  return (
    <div className="flex flex-wrap items-center">
      {items.map((item, idx) => (
        <div
          key={item.id}
          className="group relative -mr-2.5 last:mr-0"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.7 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { type: 'spring', stiffness: 280, damping: 16 },
                }}
                exit={{ opacity: 0, y: 10, scale: 0.7 }}
                style={{ translateX, rotate, whiteSpace: 'nowrap' }}
                className="pointer-events-none absolute -top-14 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-white/20 bg-[#0b0816]/95 px-3 py-1.5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.85)] backdrop-blur-md"
              >
                <div className="text-xs font-bold text-white">{item.name}</div>
                <div className="text-[10px] font-medium text-[#ff85c0]">
                  {item.designation}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => onSelect?.(item)}
            onMouseMove={handleMouseMove}
            aria-label={`${item.name} — ${item.designation}`}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#09080f] text-xs font-extrabold text-white shadow-md transition-transform duration-200 group-hover:z-30 group-hover:scale-110"
            style={{
              background: `linear-gradient(135deg, ${item.color}, #18142a)`,
            }}
          >
            {item.initials}
          </button>
        </div>
      ))}
    </div>
  );
}

/**
 * Aceternity UI-style seamless infinite horizontal moving cards marquee.
 */
export function InfiniteMovingCards({
  items,
  reverse = false,
  renderItem,
  className,
  itemClassName = 'w-[320px] sm:w-[350px]',
}) {
  const repeated = [...items, ...items];

  return (
    <div
      className={cn(
        'marquee-wrapper relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        className,
      )}
    >
      <div
        className={cn(
          'flex w-max items-stretch gap-4 py-2',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
      >
        {repeated.map((item, idx) => (
          <div key={`${item.id}-${idx}`} className={cn('flex shrink-0', itemClassName)}>
            {renderItem(item)}
          </div>
        ))}
      </div>
    </div>
  );
}
