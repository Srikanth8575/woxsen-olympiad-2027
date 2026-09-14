"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 38,
    damping: 30,
    mass: 0.85,
    restDelta: 0.0001,
  });

  /* =========================================================
     INTRO
  ========================================================== */

  const introOpacity = useTransform(
    smoothProgress,
    [0, 0.14, 0.22],
    [1, 1, 0]
  );

  const introScale = useTransform(
    smoothProgress,
    [0, 0.14, 0.22],
    [1, 1, 0.88]
  );

  const introY = useTransform(
    smoothProgress,
    [0, 0.14, 0.22],
    ["0%", "0%", "-3%"]
  );

  /* =========================================================
     SPLIT HERO
  ========================================================== */

  const splitOpacity = useTransform(
    smoothProgress,
    [0.18, 0.26],
    [0, 1]
  );

  const splitY = useTransform(
    smoothProgress,
    [0.18, 0.26],
    [30, 0]
  );

  /* =========================================================
     2025
  ========================================================== */

  const opacity2025 = useTransform(
    smoothProgress,
    [0.24, 0.30, 0.46, 0.53],
    [0, 1, 1, 0]
  );

  const x2025 = useTransform(
    smoothProgress,
    [0.24, 0.31, 0.46, 0.53],
    ["7%", "0%", "0%", "-8%"]
  );

  const scale2025 = useTransform(
    smoothProgress,
    [0.24, 0.31, 0.46, 0.53],
    [0.95, 1, 1, 0.95]
  );

  const text2025Y = useTransform(
    smoothProgress,
    [0.27, 0.32],
    [24, 0]
  );

  const text2025Opacity = useTransform(
    smoothProgress,
    [0.27, 0.32],
    [0, 1]
  );

  /* =========================================================
     2026
  ========================================================== */

  const opacity2026 = useTransform(
    smoothProgress,
    [0.50, 0.57, 0.71, 0.78],
    [0, 1, 1, 0]
  );

  const x2026 = useTransform(
    smoothProgress,
    [0.50, 0.58, 0.71, 0.78],
    ["7%", "0%", "0%", "-8%"]
  );

  const scale2026 = useTransform(
    smoothProgress,
    [0.50, 0.58, 0.71, 0.78],
    [0.95, 1, 1, 0.95]
  );

  const text2026Y = useTransform(
    smoothProgress,
    [0.53, 0.59],
    [24, 0]
  );

  const text2026Opacity = useTransform(
    smoothProgress,
    [0.53, 0.59],
    [0, 1]
  );

  /* =========================================================
     2027
  ========================================================== */

  const opacity2027 = useTransform(
    smoothProgress,
    [0.75, 0.83, 1],
    [0, 1, 1]
  );

  const x2027 = useTransform(
    smoothProgress,
    [0.75, 0.84, 1],
    ["7%", "0%", "0%"]
  );

  const scale2027 = useTransform(
    smoothProgress,
    [0.75, 0.84, 1],
    [0.95, 1, 1]
  );

  const futureTextY = useTransform(
    smoothProgress,
    [0.78, 0.85],
    [24, 0]
  );

  const futureTextOpacity = useTransform(
    smoothProgress,
    [0.78, 0.85],
    [0, 1]
  );

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative h-[220vh] bg-black text-white"
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(239,51,64,0.12),transparent_38%)]" />

          <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:90px_90px]" />
        </div>

        {/* =====================================================
            INTRO STATE
        ====================================================== */}

        <motion.div
          style={{
            opacity: introOpacity,
            scale: introScale,
            y: introY,
          }}
          className="absolute inset-0 z-20 flex items-center"
        >
          <div className="mx-auto w-full max-w-[1500px] px-6 pt-28 md:px-10">

            <div className="max-w-[1150px]">

              <p className="mb-8 text-[10px] uppercase tracking-[0.38em] text-neutral-500">
                Woxsen National Olympiad 2027
              </p>

              <div className="flex flex-col gap-6 md:gap-8">

                <h1 className="text-[12vw] font-black leading-[0.9] tracking-[-0.065em] md:text-[7.2vw]">
                  WOXSEN
                </h1>

                <h1 className="text-[11vw] font-black leading-[0.9] tracking-[-0.06em] text-[#ef3340] md:text-[6.5vw]">
                  NATIONAL
                </h1>

                <h1 className="text-[12vw] font-black leading-[0.9] tracking-[-0.065em] md:text-[7.2vw]">
                  OLYMPIAD
                </h1>

              </div>

              <div className="mt-10 border-t border-white/10 pt-7">
                <p className="text-xl font-medium md:text-2xl">
                  Challenge. Compete. Conquer.
                </p>

                <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-500 md:text-base">
                  India&apos;s Biggest Youth Intelligence & Skills Challenge
                </p>
              </div>

            </div>
          </div>
        </motion.div>

        {/* =====================================================
            SPLIT STATE
        ====================================================== */}

        <motion.div
          style={{
            opacity: splitOpacity,
            y: splitY,
          }}
          className="absolute inset-0 z-30"
        >
          <div className="mx-auto grid h-full max-w-[1600px] grid-cols-1 gap-8 px-6 pb-12 pt-32 md:px-10 lg:grid-cols-[0.72fr_1.28fr]">

            {/* LEFT SIDE */}
            <div className="flex items-center">

              <div className="w-full">

                <p className="text-[10px] uppercase tracking-[0.38em] text-[#ef3340]">
                  Woxsen National Olympiad 2027
                </p>

                <div className="mt-7 flex flex-col gap-5">

                  <p className="text-[4vw] font-black leading-[0.98] tracking-[-0.055em]">
                    WOXSEN
                  </p>

                  <p className="text-[3.6vw] font-black leading-[0.98] tracking-[-0.055em] text-[#ef3340]">
                    NATIONAL
                  </p>

                  <p className="text-[4vw] font-black leading-[0.98] tracking-[-0.055em]">
                    OLYMPIAD
                  </p>

                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-base font-medium">
                    Challenge. Compete. Conquer.
                  </p>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-neutral-500">
                    India&apos;s Biggest Youth Intelligence & Skills Challenge
                  </p>
                </div>

                <div className="mt-7 grid max-w-sm grid-cols-2 gap-6">

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-600">
                      Dates
                    </p>

                    <p className="mt-2 text-sm font-semibold">
                      27–28 JAN 2027
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-neutral-600">
                      Prize Pool
                    </p>

                    <p className="mt-2 text-sm font-semibold">
                      ₹1 CRORE+
                    </p>
                  </div>

                </div>

                <a
                  href="https://wouolympiad.woxsen.edu.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex rounded-full bg-[#ef3340] px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
                >
                  Register Now ↗
                </a>

              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative hidden h-full lg:block">

              {/* 2025 */}
              <motion.div
                style={{
                  opacity: opacity2025,
                  x: x2025,
                  scale: scale2025,
                }}
                className="absolute inset-0 flex items-center"
              >
                <div className="grid w-full grid-cols-[0.9fr_1.1fr] items-center gap-6">

                  <div className="relative h-[68vh]">
                    <Image
                      src="/winners/winner-2025.webp"
                      alt="Latha Indrani Busireddy"
                      fill
                      priority
                      className="object-contain object-bottom"
                    />
                  </div>

                  <motion.div
                    style={{
                      y: text2025Y,
                      opacity: text2025Opacity,
                    }}
                  >
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#ef3340]">
                      2025 / Winner
                    </p>

                    <h2 className="mt-5 text-[4vw] font-black leading-[1] tracking-[-0.055em]">
                      LATHA
                      <br />
                      INDRANI
                      <br />

                      <span className="text-[#ef3340]">
                        BUSIREDDY
                      </span>
                    </h2>

                    <div className="mt-6 h-px max-w-sm bg-white/10" />

                    <p className="mt-6 text-base font-medium">
                      Olympiad Brainiac 2025
                    </p>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-neutral-500">
                      Internship at Jamboree and winner of a GMAT course.
                    </p>
                  </motion.div>

                </div>
              </motion.div>

              {/* 2026 */}
              <motion.div
                style={{
                  opacity: opacity2026,
                  x: x2026,
                  scale: scale2026,
                }}
                className="absolute inset-0 flex items-center"
              >
                <div className="grid w-full grid-cols-[0.9fr_1.1fr] items-center gap-6">

                  <div className="relative h-[72vh]">

                    <div className="absolute left-1/2 top-1/2 h-[45%] w-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef3340]/15 blur-[90px]" />

                    <Image
                      src="/winners/winner-2026.webp"
                      alt="Shrika Rana"
                      fill
                      priority
                      className="object-contain object-bottom"
                    />
                  </div>

                  <motion.div
                    style={{
                      y: text2026Y,
                      opacity: text2026Opacity,
                    }}
                  >
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#ef3340]">
                      2026 / Winner
                    </p>

                    <h2 className="mt-5 text-[4.8vw] font-black leading-[1] tracking-[-0.055em]">
                      SHRIKA
                      <br />

                      <span className="text-[#ef3340]">
                        RANA
                      </span>
                    </h2>

                    <div className="mt-6 h-px max-w-sm bg-white/10" />

                    <p className="mt-6 text-base font-medium">
                      Olympiad Brainiac 2026
                    </p>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-neutral-500">
                      Winner 2026 with an internship opportunity at Innomatics.
                    </p>
                  </motion.div>

                </div>
              </motion.div>

              {/* 2027 */}
              <motion.div
                style={{
                  opacity: opacity2027,
                  x: x2027,
                  scale: scale2027,
                }}
                className="absolute inset-0 flex items-center"
              >
                <div className="grid w-full grid-cols-[0.9fr_1.1fr] items-center gap-6">

                  <div className="relative h-[70vh]">

                    <div className="absolute left-1/2 top-1/2 h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef3340]/15 blur-[100px]" />

                    <Image
                      src="/winners/whos-next.webp"
                      alt="Are You The One?"
                      fill
                      priority
                      className="object-contain object-bottom"
                    />
                  </div>

                  <motion.div
                    style={{
                      y: futureTextY,
                      opacity: futureTextOpacity,
                    }}
                  >
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#ef3340]">
                      The Legacy Continues
                    </p>

                    <h2 className="mt-5 font-black tracking-[-0.06em]">

                      <span className="block text-[3.7vw] leading-[0.95]">
                        ARE YOU THE
                      </span>

                      <span className="mt-2 block text-[7vw] leading-[0.82] text-[#ef3340]">
                        ONE?
                      </span>

                    </h2>

                    <div className="mt-6 h-px max-w-sm bg-white/10" />

                    <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-500">
                      The next Olympiad champion has not been crowned yet.
                      That name could be yours.
                    </p>
                  </motion.div>

                </div>
              </motion.div>

            </div>

          </div>
        </motion.div>

        {/* PROGRESS */}
        <div className="absolute bottom-6 left-6 right-6 z-[100] md:left-10 md:right-10">
          <div className="relative h-px bg-white/10">

            <motion.div
              style={{
                scaleX: smoothProgress,
                transformOrigin: "left",
              }}
              className="absolute inset-0 bg-[#ef3340]"
            />

          </div>
        </div>

      </div>
    </section>
  );
}