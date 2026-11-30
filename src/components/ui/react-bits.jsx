import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * React Bits-style pointer-tracking radial neon spotlight card.
 * Updates CSS custom properties directly on DOM refs to avoid React re-renders on pointer move.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(255, 30, 138, 0.22)',
}) {
  const cardRef = useRef(null);
  const spotRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const spot = spotRef.current;
    if (!card || !spot) return;
    const rect = card.getBoundingClientRect();
    spot.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    spot.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    spot.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    if (spotRef.current) {
      spotRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'relative isolate rounded-3xl border border-white/12 bg-[#0b0915]/92 transition-colors duration-300',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
      >
        <div
          ref={spotRef}
          className="absolute -inset-px opacity-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 65%)`,
          }}
        />
      </div>
      {children}
    </div>
  );
}

/**
 * React Bits-style animated metallic/neon sheen text pill or accent label.
 */
export function ShinyText({ children, className }) {
  return (
    <span
      className={cn(
        'animate-shiny-text inline-block bg-gradient-to-r from-white/55 via-white to-white/55 bg-clip-text text-transparent',
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * React Bits-style staggered word-by-word blur-to-sharp reveal heading.
 */
export function BlurText({ text, className, delayOffset = 0 }) {
  const words = text.split(' ');

  return (
    <span className={cn('inline-flex flex-wrap gap-x-2.5', className)}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{
            duration: 0.45,
            delay: delayOffset + idx * 0.07,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * React Bits-style spring 3D perspective tilted card.
 */
export function TiltedCard({ children, className, maxTilt = 7 }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    { stiffness: 250, damping: 22 },
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    { stiffness: 250, damping: 22 },
  );

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 950 }}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn('h-full', className)}
      >
        {children}
      </motion.div>
    </div>
  );
}
