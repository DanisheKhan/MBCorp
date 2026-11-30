import { motion } from 'framer-motion';
import {
  BROTHERS_PROFILES,
  LEGACY_CARDS,
  SAFARNAMA_MILESTONES,
} from '../data/siteData';

export default function BrothersPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-baseline gap-3">
          <h1 className="font-display text-5xl tracking-wide text-white uppercase sm:text-6xl">
            THE
          </h1>
          <span className="font-serif-accent text-5xl text-[#ff3b9a] sm:text-6xl">
            brothers
          </span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
          Manmeet and Harmeet Singh, a musical duo whose legacy spans two
          decades of chart-topping success and cinematic excellence.
        </p>

        {/* Two Tall Portrait Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {BROTHERS_PROFILES.map((brother, idx) => (
            <motion.article
              key={brother.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className={`group rounded-3xl border border-white/10 bg-white/[0.025] p-4 backdrop-blur-sm transition-all duration-300 ${brother.borderHover}`}
            >
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[48px] rounded-b-2xl bg-[#0b0912]">
                <img
                  src={brother.image}
                  alt={brother.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06050a] via-[#06050a]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h2 className="font-display text-3xl tracking-wide text-white uppercase sm:text-4xl">
                    {brother.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-white/80">
                    {brother.role}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#0b0914]/90 p-5">
                <h3 className="text-xs font-extrabold tracking-[0.18em] text-white/90 uppercase">
                  {brother.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {brother.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* THE LEGACY */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-7 flex items-baseline gap-3"
        >
          <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
            THE
          </h2>
          <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
            legacy
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {LEGACY_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors hover:border-white/25"
            >
              <h3 className="text-xs font-extrabold tracking-[0.2em] text-white/90 uppercase">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SAFARNAMA TIMELINE */}
      <section>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl"
        >
          SAFARNAMA
        </motion.h2>

        <div className="relative mt-9 pl-8 sm:pl-10">
          {/* Glowing vertical spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              originY: 0,
              background:
                'linear-gradient(180deg, #facc15 0%, #ff1e8a 35%, #22d3ee 70%, #a855f7 100%)',
            }}
            className="absolute top-2 bottom-2 left-2.5 w-[2px] rounded-full sm:left-3"
          />

          <div className="space-y-8">
            {SAFARNAMA_MILESTONES.map((milestone, idx) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative"
              >
                <span
                  className={`absolute -left-8 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#06050a] text-sm sm:-left-10 ${milestone.dotColor}`}
                  aria-hidden="true"
                >
                  ✦
                </span>
                <div className="text-base font-extrabold text-white sm:text-lg">
                  {milestone.year}
                </div>
                <p className="mt-1 text-sm text-white/65 sm:text-base">
                  {milestone.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
