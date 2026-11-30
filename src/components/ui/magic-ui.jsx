import { useEffect, useRef } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Magic UI-style animated neon border beam traveling around a rounded card.
 * Pauses automatically when scrolled offscreen to keep frame rates silky smooth.
 */
export function BorderBeam({
  className,
  duration = 8,
  colorFrom = '#ff1e8a',
  colorTo = '#22d3ee',
  delay = 0,
}) {
  const beamRef = useRef(null);
  const isInView = useInView(beamRef, { margin: '120px' });

  return (
    <div
      ref={beamRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute -inset-[1px] z-20 overflow-hidden rounded-[inherit]',
        className,
      )}
      style={{
        padding: '1.5px',
        WebkitMask:
          'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    >
      <div
        className="animate-border-beam absolute top-1/2 left-1/2 aspect-square w-[260%] min-h-[260%]"
        style={{
          '--beam-duration': `${duration}s`,
          animationDelay: `${delay}s`,
          animationPlayState: isInView ? 'running' : 'paused',
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 250deg, ${colorFrom} 305deg, ${colorTo} 345deg, transparent 360deg)`,
        }}
      />
    </div>
  );
}

/**
 * Magic UI-style spring count-up number ticker triggered when entering view.
 */
export function NumberTicker({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
}) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 36,
    stiffness: 110,
  });
  const isInView = useInView(ref, { once: true, margin: '0px' });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (!ref.current) return;
      const formatted =
        decimals > 0
          ? latest.toFixed(decimals)
          : Math.round(latest).toLocaleString('en-US');
      ref.current.textContent = `${prefix}${formatted}${suffix}`;
    });
    return () => unsubscribe();
  }, [springValue, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}0{suffix}
    </span>
  );
}

/**
 * Magic UI-style concentric orbiting badge ring around a central hub.
 */
export function OrbitingCircles({
  items,
  radius = 110,
  duration = 26,
  reverse = false,
  angleOffset = 0,
  className,
}) {
  const orbitRef = useRef(null);
  const isInView = useInView(orbitRef, { margin: '120px' });
  const playState = isInView ? 'running' : 'paused';

  return (
    <div
      ref={orbitRef}
      className={cn(
        'pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]',
        className,
      )}
      style={{ width: radius * 2, height: radius * 2 }}
    >
      <div
        className={cn(
          'relative h-full w-full',
          reverse ? 'animate-orbit-reverse' : 'animate-orbit',
        )}
        style={{ '--orbit-duration': `${duration}s`, animationPlayState: playState }}
      >
        {items.map((item, idx) => {
          const angle = angleOffset + (idx / items.length) * 360;
          return (
            <div
              key={item.label}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(${radius}px) rotate(-${angle}deg)`,
              }}
            >
              <div
                className={cn(
                  'pointer-events-auto flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0e0b1a]/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white/90 uppercase shadow-[0_6px_20px_rgba(0,0,0,0.6)]',
                  reverse ? 'animate-orbit' : 'animate-orbit-reverse',
                )}
                style={{ '--orbit-duration': `${duration}s`, animationPlayState: playState }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 8px ${item.color}`,
                  }}
                />
                <span>{item.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Magic UI-style staggered spring list reveal.
 */
export function AnimatedList({ children, className }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className={cn('flex flex-col gap-2.5', className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual animated list row paired with AnimatedList.
 */
export function AnimatedListItem({ children, className }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: 'spring', stiffness: 320, damping: 24 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Magic UI-style macOS magnifying Dock for interactive icon/category launches.
 */
export function Dock({ children, className }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        'flex h-16 items-end gap-2.5 rounded-2xl border border-white/15 bg-[#0c0816]/85 px-3.5 pb-2.5 backdrop-blur-xl',
        className,
      )}
    >
      {typeof children === 'function' ? children(mouseX) : children}
    </motion.div>
  );
}

/**
 * Individual magnifying item inside a Magic UI Dock.
 */
export function DockIcon({
  mouseX,
  label,
  accentColor = '#ff1e8a',
  onClick,
  children,
}) {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-120, 0, 120], [40, 58, 40]);
  const size = useSpring(sizeSync, {
    mass: 0.12,
    stiffness: 220,
    damping: 16,
  });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      style={{ width: size, height: size }}
      aria-label={label}
      title={label}
      className="group relative flex cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/40 hover:bg-white/[0.12]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-md border border-white/15 bg-[#09080f]/95 px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity group-hover:opacity-100"
        style={{ boxShadow: `0 0 18px ${accentColor}55` }}
      />
      {children}
    </motion.button>
  );
}

/**
 * Reusable GPU-composited 3-bar audio equalizer indicator for active/hovered tracks.
 */
export function MiniEqualizer({
  active = true,
  color = '#ff1e8a',
  className,
}) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex h-3.5 items-end gap-[2.5px]', className)}
    >
      {[0, 0.16, 0.32].map((delay, idx) => (
        <span
          key={idx}
          className={cn(
            'h-full w-[2.5px] rounded-full transition-transform duration-200',
            active && 'animate-eq-bar',
          )}
          style={{
            backgroundColor: color,
            transformOrigin: 'bottom',
            transform: active ? undefined : 'scaleY(0.35)',
            '--eq-duration': `${0.75 + idx * 0.12}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </span>
  );
}
