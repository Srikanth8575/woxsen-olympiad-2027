"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

import Header from "@/components/header";
import Countdown from "@/components/countdown";
import About from "@/components/about";
import PrizePool from "@/components/prizePool";
import Rounds from "@/components/rounds";
import Speakers from "@/components/speakers";
import Testimonials from "@/components/testimonials";
import Sponsors from "@/components/sponsors";
import RegisterCTA from "@/components/registerCTA";
import Footer from "@/components/footer";
import ScrollBackground from "@/components/scrollbackground";

export default function Home() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  /* =========================================================
     HERO SCROLL
  ========================================================== */

  const progress = useSpring(scrollYProgress, {
    stiffness: 58,
    damping: 24,
    mass: 0.5,
    restDelta: 0.0001,
  });

  /* =========================================================
     WINNER SCROLL
  ========================================================== */

  const winnerProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 22,
    mass: 0.45,
    restDelta: 0.0001,
  });

  /* =========================================================
     INTRO EXIT
  ========================================================== */

  const introOpacity = useTransform(
    progress,
    [0, 0.12, 0.24],
    [1, 1, 0]
  );

  const introScale = useTransform(
    progress,
    [0, 0.12, 0.24],
    [1, 1, 0.97]
  );

  /* =========================================================
     COMPACT LEFT STATE
  ========================================================== */

  const compactOpacity = useTransform(
    progress,
    [0.17, 0.27],
    [0, 1]
  );

  const compactX = useTransform(
    progress,
    [0.17, 0.27],
    [-24, 0]
  );

  const compactY = useTransform(
    progress,
    [0.17, 0.27],
    [14, 0]
  );

  /* =========================================================
     WINNERS STAGE
  ========================================================== */

  const winnersStageOpacity = useTransform(
    winnerProgress,
    [0.22, 0.31],
    [0, 1]
  );

  /* =========================================================
     2025
  ========================================================== */

  const opacity2025 = useTransform(
    winnerProgress,
    [0.24, 0.31, 0.39, 0.46],
    [0, 1, 1, 0]
  );

  const x2025 = useTransform(
    winnerProgress,
    [0.24, 0.32, 0.39, 0.46],
    ["8%", "0%", "0%", "-7%"]
  );

  const scale2025 = useTransform(
    winnerProgress,
    [0.24, 0.32, 0.39, 0.46],
    [0.965, 1, 1, 0.985]
  );

  const blur2025 = useTransform(
    winnerProgress,
    [0.24, 0.32, 0.39, 0.46],
    [3, 0, 0, 2]
  );

  const filter2025 =
    useMotionTemplate`blur(${blur2025}px)`;

  const text2025Y = useTransform(
    winnerProgress,
    [0.28, 0.34, 0.4, 0.46],
    [28, 0, 0, -30]
  );

  const text2025Opacity = useTransform(
    winnerProgress,
    [0.28, 0.34, 0.4, 0.46],
    [0, 1, 1, 0]
  );

  /* =========================================================
     2026
  ========================================================== */

  const opacity2026 = useTransform(
    winnerProgress,
    [0.4, 0.48, 0.56, 0.63],
    [0, 1, 1, 0]
  );

  const x2026 = useTransform(
    winnerProgress,
    [0.4, 0.49, 0.56, 0.63],
    ["8%", "0%", "0%", "-7%"]
  );

  const scale2026 = useTransform(
    winnerProgress,
    [0.4, 0.49, 0.56, 0.63],
    [0.965, 1, 1, 0.985]
  );

  const blur2026 = useTransform(
    winnerProgress,
    [0.4, 0.49, 0.56, 0.63],
    [3, 0, 0, 2]
  );

  const filter2026 =
    useMotionTemplate`blur(${blur2026}px)`;

  const text2026Y = useTransform(
    winnerProgress,
    [0.44, 0.5, 0.57, 0.63],
    [28, 0, 0, -30]
  );

  const text2026Opacity = useTransform(
    winnerProgress,
    [0.44, 0.5, 0.57, 0.63],
    [0, 1, 1, 0]
  );

  /* =========================================================
     2027
  ========================================================== */

  const opacity2027 = useTransform(
    winnerProgress,
    [0.57, 0.66, 1],
    [0, 1, 1]
  );

  const x2027 = useTransform(
    winnerProgress,
    [0.57, 0.67, 1],
    ["8%", "0%", "0%"]
  );

  const scale2027 = useTransform(
    winnerProgress,
    [0.57, 0.67, 1],
    [0.965, 1, 1]
  );

  const blur2027 = useTransform(
    winnerProgress,
    [0.57, 0.67, 1],
    [3, 0, 0]
  );

  const filter2027 =
    useMotionTemplate`blur(${blur2027}px)`;

  const text2027Y = useTransform(
    winnerProgress,
    [0.61, 0.69, 1],
    [28, 0, 0]
  );

  const text2027Opacity = useTransform(
    winnerProgress,
    [0.61, 0.69, 1],
    [0, 1, 1]
  );

  return (
    <>
      <Header />

      <main className="relative bg-black text-white">

        {/* =====================================================
            HERO + WINNERS
        ====================================================== */}

        <section
          ref={heroRef}
          id="top"
          className="relative h-[230svh] bg-black text-white md:h-[135vh]"
        >
          <div className="sticky top-0 h-[100svh] overflow-hidden md:h-screen">

            {/* BACKGROUND */}

            <div className="pointer-events-none absolute inset-0">

              <Image
                src="/hero/hero-bg.webp"
                alt=""
                fill
                priority
                className="object-cover opacity-50"
              />

              <div className="absolute inset-0 bg-black/70" />

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,rgba(239,51,64,0.16),transparent_38%)]" />

              <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:90px_90px]" />

            </div>

            {/* =================================================
                INTRO
            ================================================== */}

            <motion.div
              style={{
                opacity: introOpacity,
                scale: introScale,
              }}
              className="absolute inset-0 z-20 flex items-center justify-center"
            >

              <div className="w-full max-w-[1050px] px-5 pt-20 text-center sm:px-6 sm:pt-24 md:px-6 md:pt-28">

                <div className="overflow-hidden">

                  <motion.h1
                    initial={{
                      y: "110%",
                      opacity: 0,
                    }}
                    animate={{
                      y: "0%",
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.85,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-black tracking-[-0.055em]"
                  >

                    <span className="block text-[11vw] leading-[0.94] sm:text-[9vw] md:text-[5vw] md:leading-[0.9]">

                      WOXSEN{" "}

                      <span className="text-[#ef3340]">
                        NATIONAL
                      </span>

                    </span>

                  </motion.h1>

                </div>

                <div className="mt-2 overflow-hidden">

                  <motion.h2
                    initial={{
                      y: "110%",
                      opacity: 0,
                    }}
                    animate={{
                      y: "0%",
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.85,
                      delay: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-[14vw] font-black leading-[0.88] tracking-[-0.055em] sm:text-[11vw] md:text-[5.8vw] md:leading-[0.9]"
                  >
                    OLYMPIAD
                  </motion.h2>

                </div>

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-4 text-2xl font-medium tracking-[-0.03em] sm:text-3xl md:text-4xl"
                >
                  2027
                </motion.p>

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 24,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mx-auto mt-6 max-w-[330px] text-base font-semibold leading-6 tracking-[-0.02em] text-white sm:text-lg md:mt-7 md:max-w-none md:text-3xl md:leading-normal md:tracking-[-0.025em]"
                >
                  India&apos;s Biggest Youth Intelligence & Skills Challenge
                </motion.p>

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 28,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 0.82,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mx-auto mt-7 flex max-w-[760px] flex-col items-center border-t border-white/10 pt-5 text-center md:mt-9 md:pt-7"
                >

                  <p className="mb-4 text-[8px] uppercase tracking-[0.28em] text-neutral-400 md:mb-6 md:text-[9px] md:tracking-[0.35em]">
                    The Challenge Begins In
                  </p>

                  <div className="flex w-full justify-center">
                    <Countdown />
                  </div>

                </motion.div>

              </div>

            </motion.div>

            {/* =================================================
                SCROLLED STATE
            ================================================== */}

            <motion.div
              style={{
                opacity: compactOpacity,
              }}
              className="absolute inset-0 z-30"
            >

              <div className="mx-auto grid h-full max-w-[1600px] grid-cols-1 gap-0 px-5 pb-8 pt-20 md:grid-cols-[0.40fr_0.60fr] md:gap-8 md:px-8 md:pb-12 md:pt-32">

                {/* LEFT */}

                <motion.div
                  style={{
                    x: compactX,
                    y: compactY,
                  }}
                  className="hidden h-full items-center md:flex"
                >

                  <div className="w-full max-w-[470px]">

                    <h2 className="font-black tracking-[-0.055em]">

                      <span className="block text-[3.1vw] leading-[0.95]">
                        WOXSEN
                      </span>

                      <span className="mt-2 block text-[4.1vw] leading-[0.9] text-[#ef3340]">
                        NATIONAL
                      </span>

                      <span className="mt-2 block text-[4.1vw] leading-[0.9]">
                        OLYMPIAD
                      </span>

                    </h2>

                    <p className="mt-6 text-lg font-semibold tracking-[-0.02em]">
                      Challenge. Compete. Conquer.
                    </p>

                    <p className="mt-5 max-w-[420px] text-lg font-medium leading-7 text-neutral-300">
                      India&apos;s Biggest Youth
                      <br />
                      Intelligence & Skills Challenge
                    </p>

                    <div className="mt-7 max-w-[400px] border-t border-white/10 pt-6">

                      <p className="text-[9px] uppercase tracking-[0.32em] text-neutral-500">
                        Event Date
                      </p>

                      <p className="mt-3 text-2xl font-black tracking-[-0.03em] md:text-3xl">
                        27–28 JAN 2027
                      </p>

                    </div>

                  </div>

                </motion.div>

                {/* RIGHT WINNERS */}

                <motion.div
                  id="winners"
                  style={{
                    opacity: winnersStageOpacity,
                  }}
                  className="relative h-full"
                >

                  {/* 2025 */}

                  <motion.div
                    style={{
                      opacity: opacity2025,
                      x: x2025,
                      scale: scale2025,
                      filter: filter2025,
                      willChange: "transform, opacity, filter",
                    }}
                    className="absolute inset-0 flex items-center"
                  >

                    <div className="grid h-full w-full grid-rows-[minmax(0,1fr)_auto] items-end gap-2 md:h-auto md:grid-cols-[0.48fr_0.52fr] md:grid-rows-none md:items-center md:gap-8">

                      <div className="relative h-[48svh] sm:h-[52svh] md:h-[68vh]">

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
                          willChange: "transform, opacity",
                        }}
                        className="pb-7 text-center md:pb-0 md:text-left"
                      >

                        <p className="text-[9px] uppercase tracking-[0.4em] text-[#ef3340]">
                          2025 / Winner
                        </p>

                        <h2 className="mt-3 text-[11vw] font-black leading-[0.95] tracking-[-0.05em] sm:text-[9vw] md:mt-5 md:text-[3.8vw] md:leading-[1.06] md:tracking-[-0.055em]">

                          LATHA
                          <br />

                          INDRANI
                          <br />

                          <span className="text-[#ef3340]">
                            BUSIREDDY
                          </span>

                        </h2>

                        <div className="mx-auto mt-4 h-px max-w-[260px] bg-white/10 md:mx-0 md:mt-6 md:max-w-sm" />

                        <p className="mt-4 text-sm font-semibold md:mt-6 md:text-base">
                          Olympiad Brainiac 2025
                        </p>

                        <p className="mx-auto mt-2 max-w-[310px] text-xs leading-5 text-neutral-500 md:mx-0 md:mt-3 md:max-w-sm md:text-sm md:leading-7">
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
                      filter: filter2026,
                      willChange: "transform, opacity, filter",
                    }}
                    className="absolute inset-0 flex items-center"
                  >

                    <div className="grid h-full w-full grid-rows-[minmax(0,1fr)_auto] items-end gap-2 md:h-auto md:grid-cols-[0.48fr_0.52fr] md:grid-rows-none md:items-center md:gap-8">

                      <div className="relative h-[50svh] sm:h-[54svh] md:h-[72vh]">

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
                          willChange: "transform, opacity",
                        }}
                        className="pb-7 text-center md:pb-0 md:text-left"
                      >

                        <p className="text-[9px] uppercase tracking-[0.4em] text-[#ef3340]">
                          2026 / Winner
                        </p>

                        <h2 className="mt-3 text-[13vw] font-black leading-[0.95] tracking-[-0.05em] sm:text-[10vw] md:mt-5 md:text-[4.4vw] md:leading-[1.06] md:tracking-[-0.055em]">

                          SHRIKA
                          <br />

                          <span className="text-[#ef3340]">
                            RANA
                          </span>

                        </h2>

                        <div className="mx-auto mt-4 h-px max-w-[260px] bg-white/10 md:mx-0 md:mt-6 md:max-w-sm" />

                        <p className="mt-4 text-sm font-semibold md:mt-6 md:text-base">
                          Olympiad Brainiac 2026
                        </p>

                        <p className="mx-auto mt-2 max-w-[310px] text-xs leading-5 text-neutral-500 md:mx-0 md:mt-3 md:max-w-sm md:text-sm md:leading-7">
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
                      filter: filter2027,
                      willChange: "transform, opacity, filter",
                    }}
                    className="absolute inset-0 flex items-center"
                  >

                    <div className="grid h-full w-full grid-rows-[minmax(0,1fr)_auto] items-end gap-2 md:h-auto md:grid-cols-[0.48fr_0.52fr] md:grid-rows-none md:items-center md:gap-8">

                      <div className="relative h-[49svh] sm:h-[53svh] md:h-[70vh]">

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
                          y: text2027Y,
                          opacity: text2027Opacity,
                          willChange: "transform, opacity",
                        }}
                        className="pb-8 text-center md:pb-0 md:text-left"
                      >

                        <p className="text-[9px] uppercase tracking-[0.4em] text-[#ef3340]">
                          The Legacy Continues
                        </p>

                        <h2 className="mt-5 font-black tracking-[-0.06em]">

                          <span className="block whitespace-nowrap text-[8vw] leading-[1] sm:text-[6vw] md:text-[3vw]">
                            ARE YOU THE
                          </span>

                          <span className="mt-2 block text-[17vw] leading-[0.82] text-[#ef3340] sm:text-[13vw] md:mt-3 md:text-[6.5vw] md:leading-[0.8]">
                            ONE?
                          </span>

                        </h2>

                        <div className="mx-auto mt-5 h-px max-w-[260px] bg-white/10 md:mx-0 md:mt-7 md:max-w-sm" />

                        <p className="mx-auto mt-4 max-w-[310px] text-xs leading-5 text-neutral-500 md:mx-0 md:mt-6 md:max-w-sm md:text-sm md:leading-7">
                          The next Olympiad champion has not been crowned yet.
                          That name could be yours.
                        </p>

                      </motion.div>

                    </div>

                  </motion.div>

                </motion.div>

              </div>

            </motion.div>

            {/* HERO PROGRESS */}

            <div className="absolute bottom-3 left-5 right-5 z-[100] md:bottom-5 md:left-8 md:right-8">

              <div className="relative h-px bg-white/10">

                <motion.div
                  style={{
                    scaleX: progress,
                    transformOrigin: "left",
                  }}
                  className="absolute inset-0 bg-[#ef3340]"
                />

              </div>

            </div>

          </div>
        </section>

        {/* =====================================================
            REST OF WEBSITE
        ====================================================== */}

        <About />
        <PrizePool />
        <Rounds />
        <Speakers />
        <Testimonials />
        <Sponsors />
        <RegisterCTA />

      </main>

      <Footer />

      {/* =====================================================
          GLOBAL ABSTRACT SCROLL ART

          IMPORTANT:
          It is intentionally rendered AFTER the website so
          solid black section backgrounds cannot hide it.

          The ScrollBackground itself has pointer-events-none
          and a center mask, so it does not block buttons,
          text, images, links or hover effects.
      ====================================================== */}

      <ScrollBackground />
    </>
  );
}