"use client";
import { useScroll, useTransform, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export const Timeline = ({
  data,
  heading = "Changelog from my journey",
  subheading = "I've been working on Aceternity for the past 2 years. Here's a timeline of my journey.",
}) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const updateHeight = () => {
      const rect = el.getBoundingClientRect();
      setHeight(rect.height);
    };
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-[#0b0915]/85 font-sans backdrop-blur-xl md:px-10"
      ref={containerRef}
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-8 sm:px-8 sm:pt-14">
        <h2 className="mb-3 text-white">
          {heading}
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
          {subheading}
        </p>
      </div>

      <div ref={ref} className="relative mx-auto max-w-6xl pb-16">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:gap-10 md:pt-28"
          >
            <div className="sticky top-36 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
              <div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0b0915] shadow-[0_0_20px_rgba(255,30,138,0.25)] md:left-3">
                <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#ff1e8a] to-[#a855f7]" />
              </div>
              <h3 className="font-display hidden tracking-wide text-white/55 uppercase md:block md:pl-20 md:text-5xl">
                {item.title}
              </h3>
            </div>

            <div className="relative w-full pr-4 pl-20 md:pl-4">
              <h3 className="font-display mb-4 block text-left text-2xl tracking-wide text-white/65 uppercase md:hidden">
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute top-0 left-8 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-white/15 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] md:left-8"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-[#22d3ee] via-[#a855f7] to-[#ff1e8a]"
          />
        </div>
      </div>
    </div>
  );
};
