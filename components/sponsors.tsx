"use client";

import Image from "next/image";
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const sponsors = [
  {
    name: "ACE",
    image: "/sponsors/sponsor-01.webp",
  },
  {
    name: "AF Hyderabad",
    image: "/sponsors/sponsor-02.webp",
  },
  {
    name: "BMW Motorrad",
    image: "/sponsors/sponsor-03.webp",
  },
  {
    name: "Coursera",
    image: "/sponsors/sponsor-04.webp",
  },
  {
    name: "GeeksforGeeks",
    image: "/sponsors/sponsor-05.webp",
  },
  {
    name: "Henry Harvin",
    image: "/sponsors/sponsor-06.webp",
  },
  {
    name: "ICBI",
    image: "/sponsors/sponsor-07.webp",
  },
  {
    name: "IEFL",
    image: "/sponsors/sponsor-08.webp",
  },
  {
    name: "IMS",
    image: "/sponsors/sponsor-09.webp",
  },
  {
    name: "Innomatics",
    image: "/sponsors/sponsor-10.webp",
  },
  {
    name: "Jamboree",
    image: "/sponsors/sponsor-11.webp",
  },
  {
    name: "JSP",
    image: "/sponsors/sponsor-12.webp",
  },
  {
    name: "Pai",
    image: "/sponsors/sponsor-13.webp",
  },
  {
    name: "SACE",
    image: "/sponsors/sponsor-14.webp",
  },
];

function SponsorCard({
  sponsor,
  index,
  progress,
}: {
  sponsor: (typeof sponsors)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const itemPosition = index / (sponsors.length - 1);

  const distance = useTransform(
    progress,
    (value) => value - itemPosition
  );

  /*
   * Very subtle perspective.
   * Nothing dramatic.
   */
  const rotateY = useTransform(
    distance,
    [-0.25, 0, 0.25],
    [10, 0, -10]
  );

  const scale = useTransform(
    distance,
    [-0.22, -0.08, 0, 0.08, 0.22],
    [0.93, 0.98, 1.04, 0.98, 0.93]
  );

  const opacity = useTransform(
    distance,
    [-0.3, -0.12, 0, 0.12, 0.3],
    [0.5, 0.82, 1, 0.82, 0.5]
  );

  const y = useTransform(
    distance,
    [-0.2, 0, 0.2],
    [8, 0, 8]
  );

  return (
    <motion.div
      style={{
        rotateY,
        scale,
        opacity,
        y,
        transformPerspective: 1200,
      }}
      className="group relative h-[180px] w-[300px] shrink-0 md:h-[200px] md:w-[340px]"
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[26px] bg-[#f5f5f3] px-10 shadow-[0_18px_55px_rgba(0,0,0,0.25)] transition-shadow duration-500 group-hover:shadow-[0_25px_70px_rgba(0,0,0,0.4)]">
        {/* LOGO */}
        <div className="relative h-[85px] w-full">
          <Image
            src={sponsor.image}
            alt={sponsor.name}
            fill
            sizes="340px"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>

        {/* BRAND NAME */}
        <span className="absolute bottom-4 left-5 text-[8px] font-medium uppercase tracking-[0.22em] text-black/25">
          {sponsor.name}
        </span>

        {/* SUBTLE RED DETAIL */}
        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ef3340] transition-all duration-500 group-hover:w-full" />
      </div>
    </motion.div>
  );
}

export default function Sponsors() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /*
   * Scroll controls the entire gallery.
   * Nothing moves automatically.
   */
  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    ["40vw", "-3900px"]
  );

  /*
   * Slight parallax in the large background word.
   */
  const backgroundX = useTransform(
    scrollYProgress,
    [0, 1],
    ["2%", "-8%"]
  );

  const headingY = useTransform(
    scrollYProgress,
    [0, 0.12],
    [20, 0]
  );

  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.92, 1],
    [0.4, 1, 1, 0.45]
  );

  return (
    <>
      {/* =====================================================
          MOBILE SPONSORS — TOUCH FRIENDLY
      ====================================================== */}
      <section
        id="sponsors"
        className="relative overflow-hidden bg-black px-5 py-20 text-white md:hidden"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 top-24 h-72 w-72 rounded-full bg-[#ef3340]/10 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.014] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:80px_80px]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#ef3340]">
              06 / Previous Sponsors
            </span>
            <div className="h-px w-16 bg-[#ef3340]" />
          </div>

          <p className="mt-8 text-[10px] uppercase tracking-[0.28em] text-neutral-500">
            Collaborations That Matter
          </p>

          <h2 className="mt-4 text-[13vw] font-black leading-[0.9] tracking-[-0.065em]">
            GREAT THINGS
            <br />
            <span className="text-[#ef3340]">GROW TOGETHER.</span>
          </h2>

          <p className="mt-6 max-w-[420px] text-sm leading-7 text-neutral-400">
            A network of organisations and brands that have supported previous
            editions of the Woxsen Olympiad.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-3">
            {sponsors.map((sponsor) => (
              <motion.div
                key={sponsor.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="relative flex aspect-[1.35/1] items-center justify-center overflow-hidden rounded-[18px] bg-[#f5f5f3] p-4"
              >
                <div className="relative h-[58px] w-full">
                  <Image
                    src={sponsor.image}
                    alt={sponsor.name}
                    fill
                    sizes="50vw"
                    className="object-contain"
                  />
                </div>

                <span className="absolute bottom-2.5 left-3 text-[7px] font-medium uppercase tracking-[0.15em] text-black/30">
                  {sponsor.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          DESKTOP SPONSORS — UNCHANGED
      ====================================================== */}
      <section
        ref={sectionRef}
        id="sponsors-desktop"
        className="relative hidden h-[260vh] bg-black text-white md:block"
      >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* =========================================
            BACKGROUND
        ========================================== */}

        <div className="pointer-events-none absolute inset-0">
          {/* VERY SOFT RED LIGHT */}

          <div className="absolute left-1/2 top-[65%] h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef3340]/[0.035] blur-[160px]" />

          {/* GRID */}

          <div className="absolute inset-0 opacity-[0.012] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:100px_100px]" />

          {/* LARGE WORD */}

          <motion.div
            style={{
              x: backgroundX,
            }}
            className="absolute left-[-5%] top-[50%] whitespace-nowrap text-[18vw] font-black leading-none tracking-[-0.09em] text-white/[0.012]"
          >
            PARTNERS
          </motion.div>
        </div>

        {/* =========================================
            HEADER
        ========================================== */}

        <motion.div
          style={{
            y: headingY,
            opacity: headingOpacity,
          }}
          className="relative z-20 mx-auto max-w-[1500px] px-6 pt-14 md:px-10 md:pt-16"
        >
          {/* LABEL */}

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ef3340]">
              06 / Previous Sponsors
            </span>

            <div className="h-px w-20 bg-[#ef3340]" />
          </div>

          {/* HEADING */}

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-neutral-500">
                Collaborations That Matter
              </p>

              <h2 className="mt-4 text-[12vw] font-black leading-[0.89] tracking-[-0.07em] sm:text-[9vw] md:text-[6vw] lg:text-[4.6vw]">
                GREAT THINGS
                <br />

                <span className="text-[#ef3340]">
                  GROW TOGETHER.
                </span>
              </h2>
            </div>

            <div className="max-w-[500px] pb-1">
              <p className="text-sm leading-7 text-neutral-400 md:text-base">
                A network of organisations and brands that have supported
                previous editions of the Woxsen Olympiad.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span className="h-[5px] w-[5px] rounded-full bg-[#ef3340]" />

                <span className="text-[8px] uppercase tracking-[0.32em] text-neutral-600">
                  Scroll to explore
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* =========================================
            SPONSOR GALLERY
        ========================================== */}

        <div className="absolute inset-x-0 top-[62%] -translate-y-1/2">
          {/* SMALL HEADING ABOVE CARDS */}

          <div className="mx-auto mb-8 flex max-w-[1500px] items-center gap-5 px-6 md:px-10">
            <span className="text-[8px] font-medium uppercase tracking-[0.35em] text-neutral-600">
              Previous Partner Network
            </span>

            <div className="h-px flex-1 bg-white/[0.06]" />

            <span className="text-[8px] uppercase tracking-[0.28em] text-neutral-700">
              14 Brands
            </span>
          </div>

          {/* ONE CLEAN LINE */}

          <motion.div
            style={{
              x: trackX,
            }}
            className="flex w-max items-center gap-6 px-6 md:gap-8 md:px-10"
          >
            {sponsors.map((sponsor, index) => (
              <SponsorCard
                key={sponsor.name}
                sponsor={sponsor}
                index={index}
                progress={scrollYProgress}
              />
            ))}
          </motion.div>
        </div>

        {/* =========================================
            CENTER GUIDE
        ========================================== */}

        <div className="pointer-events-none absolute bottom-[92px] left-1/2 z-30 -translate-x-1/2">
          <div className="flex flex-col items-center">
            <div className="h-5 w-px bg-gradient-to-b from-transparent to-[#ef3340]/60" />

            <div className="h-[5px] w-[5px] rounded-full bg-[#ef3340]" />
          </div>
        </div>

        {/* =========================================
            PROGRESS
        ========================================== */}

        <div className="absolute bottom-7 left-1/2 z-30 flex w-[calc(100%-48px)] max-w-[1500px] -translate-x-1/2 items-center gap-5 md:w-[calc(100%-80px)]">
          <span className="text-[8px] tracking-[0.3em] text-neutral-700">
            01
          </span>

          <div className="relative h-px flex-1 overflow-hidden bg-white/[0.07]">
            <motion.div
              style={{
                scaleX: scrollYProgress,
              }}
              className="absolute inset-0 origin-left bg-[#ef3340]"
            />
          </div>

          <span className="text-[8px] tracking-[0.3em] text-neutral-700">
            14
          </span>
        </div>

        {/* =========================================
            SIDE FADES
        ========================================== */}

        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[12vw] bg-gradient-to-r from-black via-black/85 to-transparent" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[12vw] bg-gradient-to-l from-black via-black/85 to-transparent" />
      </div>
      </section>
    </>
  );
}