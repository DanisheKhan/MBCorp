import { motion } from 'framer-motion';
import { UNIVERSE_VENTURES } from '../data/siteData';
import { MBCorpEmblem, VentureLogo } from '../components/VentureLogos';
import EcosystemSpotlight from '../components/EcosystemSpotlight';
import BookingStrip from '../components/BookingStrip';
import { HoverEffectCard, HoverEffectGrid } from '../components/ui/aceternity-cards';
import { BorderBeam } from '../components/ui/magic-ui';
import { SpotlightCard } from '../components/ui/react-bits';

export default function UniversePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-baseline gap-3">
          <h1 className="font-display text-5xl tracking-wide text-white uppercase sm:text-6xl">
            THE
          </h1>
          <span className="font-serif-accent text-5xl text-[#ff3b9a] sm:text-6xl">
            universe
          </span>
        </div>
        <p className="mt-4 max-w-2xl text-base text-white/65 sm:text-lg">
          More than a music duo. Everything flows from one parent: MB Corp.
        </p>
      </motion.div>

      {/* Parent Hub Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="mx-auto mt-10 max-w-md"
      >
        <SpotlightCard
          spotlightColor="rgba(255, 30, 138, 0.22)"
          className="group relative border-[#ff1e8a]/45 bg-[#0d0a16]/90 p-6 text-center shadow-[0_0_50px_rgba(255,30,138,0.16)]"
        >
          <BorderBeam duration={10} colorFrom="#ff1e8a" colorTo="#22d3ee" />
          <div className="flex items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] py-6 transition-all duration-300 group-hover:border-[#ff1e8a]/45 group-hover:bg-white/[0.04]">
            <div className="transition-transform duration-300 group-hover:scale-105">
              <MBCorpEmblem />
            </div>
          </div>
          <h2 className="font-display mt-5 text-3xl tracking-wide text-white uppercase">
            MB CORP
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
            The parent universe: a group of companies in music and entertainment,
            bridging artistic mastery with global business infrastructure.
          </p>
        </SpotlightCard>
      </motion.div>

      {/* Desktop Org-Chart Tree Connectors */}
      <div className="hidden lg:block" aria-hidden="true">
        {/* Vertical stem from parent */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.35, delay: 0.25 }}
          style={{ originY: 0 }}
          className="mx-auto h-8 w-[2px] bg-gradient-to-b from-[#ff1e8a] to-[#a855f7]"
        />
        {/* Horizontal gradient rail spanning across 5 column centers */}
        <div className="relative mx-auto w-[calc(80%+13px)]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              background:
                'linear-gradient(90deg, #ff1e8a 0%, #60a5fa 26%, #a855f7 50%, #f59e0b 75%, #22d3ee 100%)',
            }}
            className="h-[2px] w-full"
          />
        </div>
      </div>

      {/* 5 Venture Columns */}
      <HoverEffectGrid
        layoutId="universe-ventures-hover"
        className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-5 lg:gap-3"
      >
        {UNIVERSE_VENTURES.map((venture, idx) => (
          <motion.div
            key={venture.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
            className="flex flex-col items-center"
          >
            {/* Desktop vertical branch stem */}
            <div
              className="hidden h-5 w-[2px] lg:block"
              style={{ backgroundColor: `${venture.accentColor}80` }}
              aria-hidden="true"
            />

            {/* Numbered Circular Node */}
            <div
              className={`mb-3 flex h-7 w-7 items-center justify-center rounded-full border bg-[#09080f] text-xs font-bold transition-transform duration-300 hover:scale-110 ${venture.nodeGlow}`}
            >
              {venture.number}
            </div>

            {/* Venture Card */}
            <HoverEffectCard
              index={idx}
              delay={0.05 * idx}
              accentColor={venture.accentColor}
              className="h-full w-full"
              cardClassName="p-5 text-center"
            >
              {({ isHovered }) => (
                <div className="flex h-full flex-col">
                  <div
                    className="flex items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] py-5 transition-colors duration-300"
                    style={{
                      borderColor: isHovered ? `${venture.accentColor}65` : undefined,
                    }}
                  >
                    <motion.div
                      animate={
                        isHovered ? { scale: 1.12, rotate: -4 } : { scale: 1, rotate: 0 }
                      }
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    >
                      <VentureLogo id={venture.id} />
                    </motion.div>
                  </div>

                  <h3
                    className="font-display mt-5 text-xl leading-tight tracking-wide uppercase transition-colors"
                    style={{ color: isHovered ? venture.accentColor : '#ffffff' }}
                  >
                    {venture.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-white/60 transition-colors group-hover:text-white/80">
                    {venture.description}
                  </p>
                </div>
              )}
            </HoverEffectCard>
          </motion.div>
        ))}
      </HoverEffectGrid>

      {/* ECOSYSTEM IN MOTION */}
      <EcosystemSpotlight />

      {/* BOOK THE BROS */}
      <BookingStrip />
    </div>
  );
}
