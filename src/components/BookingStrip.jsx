import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BorderBeam } from './ui/magic-ui';
import { ShinyText, SpotlightCard } from './ui/react-bits';

const INQUIRY_TYPES = [
  'Live Concert / Live 101',
  'Film Score / Brand Anthem',
  'MB Music Academy',
  'Talent Collaboration',
];

export default function BookingStrip() {
  const [selectedType, setSelectedType] = useState(INQUIRY_TYPES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section>
      <SpotlightCard
        spotlightColor="rgba(255, 30, 138, 0.22)"
        className="relative p-6 sm:p-8 lg:p-10"
      >
        <BorderBeam duration={9} colorFrom="#ff1e8a" colorTo="#22d3ee" />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase">
              <ShinyText>Studio &amp; Live Bookings</ShinyText>
            </span>
            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
                BOOK
              </h2>
              <span className="font-serif-accent text-4xl text-[#ff1e8a] sm:text-5xl">
                the bros
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
              Looking for an arena headliner via Live 101, a bespoke soundtrack,
              or joining MB Music Academy? Pick a track and send a direct studio
              brief.
            </p>

            {/* Inquiry Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {INQUIRY_TYPES.map((type) => {
                const active = selectedType === type;
                return (
                  <motion.button
                    key={type}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setSelectedType(type);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-[#ff1e8a] bg-[#ff1e8a]/20 text-white shadow-[0_0_16px_rgba(255,30,138,0.28)]'
                        : 'border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {type}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-2xl border border-[#4ade80]/35 bg-[#4ade80]/10 p-6 text-center"
                >
                  <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#4ade80]/20 text-lg text-[#4ade80]">
                    ✓
                  </span>
                  <h3 className="font-display text-2xl tracking-wide text-white uppercase">
                    SIGNAL RECEIVED
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-white/75">
                    Thanks <span className="font-bold text-white">{name}</span>! Your{' '}
                    <span className="font-semibold text-[#ff85c0]">
                      {selectedType}
                    </span>{' '}
                    brief{city ? ` from ${city}` : ''} is queued for the MB Corp
                    desk.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setCity('');
                    }}
                    className="mt-5 cursor-pointer rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white/[0.12]"
                  >
                    Send Another Brief
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:grid-cols-2 sm:p-6"
                >
                  <div>
                    <label
                      htmlFor="mb-booking-name"
                      className="mb-1.5 block text-[11px] font-bold tracking-wider text-white/55 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="mb-booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full rounded-xl border border-white/15 bg-[#09080f] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#ff1e8a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mb-booking-email"
                      className="mb-1.5 block text-[11px] font-bold tracking-wider text-white/55 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="mb-booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.com"
                      className="w-full rounded-xl border border-white/15 bg-[#09080f] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#ff1e8a] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="mb-booking-city"
                      className="mb-1.5 block text-[11px] font-bold tracking-wider text-white/55 uppercase"
                    >
                      City / Event or Project Note
                    </label>
                    <input
                      id="mb-booking-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai · Festival Headline / Studio Collab"
                      className="w-full rounded-xl border border-white/15 bg-[#09080f] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#22d3ee] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                    <span className="text-xs text-white/50">
                      Track: <strong className="text-white/85">{selectedType}</strong>
                    </span>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="w-full cursor-pointer rounded-full bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] px-6 py-2.5 text-center text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.4)] sm:w-auto"
                    >
                      Send Studio Brief &rarr;
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
