import { motion } from 'framer-motion';
import { BROTHERS_PROFILES, LEGACY_CARDS } from '../data/siteData';
import { Timeline } from '../components/ui/timeline';
import DuoAlchemy from '../components/DuoAlchemy';
import IconicCollabs from '../components/IconicCollabs';

const SAFARNAMA_TIMELINE_DATA = [
  {
    title: '2010',
    content: (
      <div>
        <p className="mb-6 text-sm leading-relaxed text-neutral-800 md:text-base dark:text-neutral-200">
          Bollywood music direction debut with <span className="font-semibold text-white">Isi Life Mein</span>,
          laying the foundation for Meet Bros&apos; signature high-energy melodies and studio craft.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="font-display text-lg tracking-wide text-[#facc15] uppercase">
              Isi Life Mein
            </div>
            <p className="mt-1 text-xs text-white/60">Debut Soundtrack &middot; 2010</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="font-display text-lg tracking-wide text-white uppercase">
              Studio Foundation
            </div>
            <p className="mt-1 text-xs text-white/60">Blending Punjabi folk hooks with modern pop</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: '2014',
    content: (
      <div>
        <p className="mb-6 text-sm leading-relaxed text-neutral-800 md:text-base dark:text-neutral-200">
          Breakout year across Bollywood soundtracks with <span className="font-semibold text-white">Baby Doll</span>,{' '}
          <span className="font-semibold text-white">Hangover</span>, and{' '}
          <span className="font-semibold text-white">Party To Banti Hai</span>, turning every club and celebration into a Meet Bros anthem.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#22d3ee]/25 bg-white/[0.03] p-4">
            <div className="font-display text-xl text-[#22d3ee]">500M+</div>
            <p className="mt-1 text-xs font-semibold text-white/80">Baby Doll</p>
            <p className="text-[11px] text-white/50">Ragini MMS 2</p>
          </div>
          <div className="rounded-2xl border border-[#a855f7]/25 bg-white/[0.03] p-4">
            <div className="font-display text-xl text-[#c084fc]">320M+</div>
            <p className="mt-1 text-xs font-semibold text-white/80">Hangover</p>
            <p className="text-[11px] text-white/50">Kick</p>
          </div>
          <div className="col-span-2 rounded-2xl border border-[#ff1e8a]/25 bg-white/[0.03] p-4 sm:col-span-1">
            <div className="font-display text-xl text-[#ff4da6]">180M+</div>
            <p className="mt-1 text-xs font-semibold text-white/80">Party To Banti Hai</p>
            <p className="text-[11px] text-white/50">Bhoothnath Returns</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: '2015–16',
    content: (
      <div>
        <p className="mb-6 text-sm leading-relaxed text-neutral-800 md:text-base dark:text-neutral-200">
          Entered the <span className="font-semibold text-[#ff4da6]">1 Billion Club</span> with{' '}
          <span className="font-semibold text-white">Chittiyaan Kalaiyaan (Roy)</span> and{' '}
          <span className="font-semibold text-white">Cham Cham (Baaghi)</span>, earning TOIFA Best Music Album and Filmfare &amp; IIFA honours.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#ff1e8a]/30 bg-gradient-to-br from-[#ff1e8a]/10 to-transparent p-5">
            <div className="font-display text-3xl text-[#4ade80]">1B+</div>
            <div className="font-display mt-1 text-xl text-white">CHITTIYAAN KALAIYAAN</div>
            <p className="mt-1 text-xs text-white/60">Roy &middot; 2015 &middot; Filmfare &amp; TOIFA</p>
          </div>
          <div className="rounded-2xl border border-[#facc15]/30 bg-gradient-to-br from-[#facc15]/10 to-transparent p-5">
            <div className="font-display text-3xl text-[#bef264]">1.3B+</div>
            <div className="font-display mt-1 text-xl text-white">CHAM CHAM</div>
            <p className="mt-1 text-xs text-white/60">Baaghi &middot; 2016 &middot; All-Time Classic</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Today',
    content: (
      <div>
        <p className="mb-6 text-sm leading-relaxed text-neutral-800 md:text-base dark:text-neutral-200">
          Over <span className="font-semibold text-white">60+ film compositions</span>, chart-topping independent releases like{' '}
          <span className="font-semibold text-white">Dil Galti Kar Baitha Hai</span>, and the five-division{' '}
          <span className="font-semibold text-[#ff4da6]">MB Corp</span> entertainment universe.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <img
            src="/meetbros.jpg"
            alt="Manmeet and Harmeet Singh - Meet Bros"
            className="h-44 w-full rounded-xl border border-white/10 object-cover object-top shadow-[0_0_24px_rgba(255,30,138,0.16)] md:h-52"
          />
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <div className="space-y-2 text-xs text-neutral-300 md:text-sm">
              <div>✦ Music Direction &amp; Scores</div>
              <div>✦ Artist Talent Management</div>
              <div>✦ MB Music Academy</div>
              <div>✦ Yantra Films &amp; Live 101</div>
            </div>
            <p className="mt-4 text-xs font-semibold tracking-wider text-[#ff4da6] uppercase">
              Music bajta rahe &middot; MB Corp
            </p>
          </div>
        </div>
      </div>
    ),
  },
];

export default function BrothersPage({ activeTrack, onPlayInBar }) {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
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

      {/* DUO ALCHEMY — INTERACTIVE STUDIO ROLES */}
      <DuoAlchemy />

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

      {/* ICONIC COLLABS — INFINITE MOVING CARDS */}
      <IconicCollabs activeTrack={activeTrack} onPlayInBar={onPlayInBar} />

      {/* SAFARNAMA TIMELINE */}
      <section className="relative w-full overflow-clip rounded-3xl border border-white/10">
        <Timeline
          data={SAFARNAMA_TIMELINE_DATA}
          heading={
            <span className="font-display text-4xl tracking-wide uppercase sm:text-5xl">
              SAFARNAMA
            </span>
          }
          subheading="From their 2010 Bollywood debut to 60+ films, billion-view anthems, and the MB Corp universe."
        />
      </section>
    </div>
  );
}
