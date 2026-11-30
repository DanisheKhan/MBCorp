import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Aceternity UI-style focus card grid where hovering illuminates the active
 * card while subtly softening sibling cards.
 */
export function FocusCards({ items, renderCard, className }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <div className={cn('grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4', className)}>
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
          'flex w-max gap-4 py-2',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
      >
        {repeated.map((item, idx) => (
          <div key={`${item.id}-${idx}`} className="w-[300px] shrink-0 sm:w-[340px]">
            {renderItem(item)}
          </div>
        ))}
      </div>
    </div>
  );
}
