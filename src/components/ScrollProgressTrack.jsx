import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressTrack() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#ff1e8a] via-[#a855f7] to-[#22d3ee] shadow-[0_0_14px_rgba(255,30,138,0.7)]"
      />
    </div>
  );
}
