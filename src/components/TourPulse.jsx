import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { TOUR_PULSE_CITIES } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function TourPulse({ onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('.tour-city-card', {
        y: 38,
        scale: 0.96,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tour-city-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.utils.toArray('.tour-energy-bar').forEach((bar) => {
        const w = bar.getAttribute('data-energy') || '90%';
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: w,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
              GLOBAL STAGE
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              pulse
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
            From packed Mumbai festivals to Wembley and Dubai arenas—live crowd
            energy across the global Meet Bros &amp; Live 101 circuit.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onNavigate('universe')}
          className="cursor-pointer rounded-full border border-[#22d3ee]/45 bg-[#22d3ee]/10 px-5 py-2 text-xs font-bold tracking-wider text-[#67e8f9] uppercase transition hover:border-[#22d3ee] hover:bg-[#22d3ee]/20"
        >
          Explore Live 101 &amp; MB Corp &rarr;
        </motion.button>
      </div>

      <div className="tour-city-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOUR_PULSE_CITIES.map((stop) => (
          <article
            key={stop.city}
            className="tour-city-card group relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.025] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-45"
              style={{ backgroundColor: stop.accent }}
            />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-3xl tracking-wide text-white uppercase">
                  {stop.city}
                </h3>
                <p className="mt-1 text-xs text-white/55">{stop.venue}</p>
              </div>
              <span
                className="rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold"
                style={{
                  borderColor: `${stop.accent}55`,
                  color: stop.accent,
                  backgroundColor: `${stop.accent}18`,
                }}
              >
                {stop.decibels}
              </span>
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold tracking-wider text-white/50 uppercase">
                <span>Crowd Energy</span>
                <span className="text-white/80">{stop.energy}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  data-energy={`${stop.energy}%`}
                  className="tour-energy-bar h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${stop.accent}, #ffffff)`,
                  }}
                />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
              <span className="text-[#ff4da6]" aria-hidden="true">
                ♪
              </span>
              <span className="truncate">{stop.anthem}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
