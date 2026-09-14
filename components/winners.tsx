"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { REGISTRATION_URL } from "@/lib/constants";

export default function Winners() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 26,
    mass: 0.7,
    restDelta: 0.0001,
  });

  /* INTRO */

  const introOpacity = useTransform(
    smoothProgress,
    [0, 0.07, 0.13],
    [1, 1, 0]
  );

  const introX = useTransform(
    smoothProgress,
    [0, 0.13],
    ["0%", "-3%"]
  );

  /* 2025 */

  const opacity2025 = useTransform(
    smoothProgress,
    [0.10, 0.16, 0.28, 0.36],
    [0, 1, 1, 0]
  );

  const x2025 = useTransform(
    smoothProgress,
    [0.10, 0.17, 0.28, 0.36],
    ["8%", "0%", "0%", "-10%"]
  );

  const scale2025 = useTransform(
    smoothProgress,
    [0.10, 0.17, 0.28, 0.36],
    [0.94, 1, 1, 0.94]
  );

  const name2025Y = useTransform(
    smoothProgress,
    [0.14, 0.18, 0.27, 0.32],
    [30, 0, 0, -20]
  );

  const name2025Opacity = useTransform(
    smoothProgress,
    [0.14, 0.18, 0.28, 0.32],
    [0, 1, 1, 0]
  );

  /* 2026 */

  const opacity2026 = useTransform(
    smoothProgress,
    [0.34, 0.41, 0.56, 0.64],
    [0, 1, 1, 0]
  );

  const x2026 = useTransform(
    smoothProgress,
    [0.34, 0.42, 0.56, 0.64],
    ["8%", "0%", "0%", "-10%"]
  );

  const scale2026 = useTransform(
    smoothProgress,
    [0.34, 0.42, 0.56, 0.64],
    [0.94, 1, 1, 0.94]
  );

  const name2026Y = useTransform(
    smoothProgress,
    [0.39, 0.43, 0.55, 0.60],
    [30, 0, 0, -20]
  );

  const name2026Opacity = useTransform(
    smoothProgress,
    [0.39, 0.43, 0.56, 0.60],
    [0, 1, 1, 0]
  );

  /* 2027 */

  const opacity2027 = useTransform(
    smoothProgress,
    [0.62, 0.70, 1],
    [0, 1, 1]
  );

  const x2027 = useTransform(
    smoothProgress,
    [0.62, 0.71, 1],
    ["8%", "0%", "0%"]
  );

  const scale2027 = useTransform(
    smoothProgress,
    [0.62, 0.71, 1],
    [0.95, 1, 1]
  );

  const futureTextY = useTransform(
    smoothProgress,
    [0.66, 0.72, 1],
    [30, 0, 0]
  );

  const futureTextOpacity = useTransform(
    smoothProgress,
    [0.66, 0.72, 1],
    [0, 1, 1]
  );

  return (
    <section
      ref={sectionRef}
      id="winners"
      className="relative h-[300vh] bg-black text-white"
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* BACKGROUND */}

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_45%,rgba(239,51,64,0.10),transparent_38%)]" />

          <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:90px_90px]" />

          <div className="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-black to-transparent" />
        </div>

        {/* SECTION LABEL */}

        <div className="absolute left-6 top-24 z-[100] md:left-10 md:top-28">
          <p className="text-[10px] uppercase tracking-[0.38em] text-[#ef3340]">
            04 / Hall Of Fame
          </p>
        </div>

        {/* INTRO */}

        <motion.div
          style={{
            opacity: introOpacity,
            x: introX,
          }}
          className="absolute inset-0 z-10 flex items-center"
        >
          <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
            <p className="text-xs uppercase tracking-[0.38em] text-neutral-500">
              The Legacy Continues
            </p>

            <h2 className="mt-6 text-[14vw] font-black leading-[0.77] tracking-[-0.075em] md:text-[7.2vw]">
              MEET THE
              <br />

              <span className="text-[#ef3340]">
                CHAMPIONS.
              </span>
            </h2>
          </div>
        </motion.div>

        {/* 2025 */}

        <motion.div
          style={{
            opacity: opacity2025,
            x: x2025,
            scale: scale2025,
          }}
          className="absolute inset-0 z-20"
        >
          <div className="mx-auto grid h-full max-w-[1500px] items-center gap-12 px-6 pt-16 md:grid-cols-[0.95fr_1.05fr] md:px-10">

            {/* IMAGE */}

            <div className="relative flex h-[72vh] items-end justify-center">
              <div className="absolute bottom-[12%] left-1/2 h-[45%] w-[45%] -translate-x-1/2 rounded-full bg-[#ef3340]/8 blur-[90px]" />

              <Image
                src="/winners/winner-2025.webp"
                alt="Latha Indrani Busireddy"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
                className="object-contain object-bottom"
              />
            </div>

            {/* DETAILS */}

            <div className="text-center md:text-left">
              <p className="text-xs uppercase tracking-[0.4em] text-[#ef3340]">
                2025 / Winner
              </p>

              <motion.div
                style={{
                  y: name2025Y,
                  opacity: name2025Opacity,
                }}
              >
                <h3 className="mt-6 text-[10vw] font-black leading-[0.95] tracking-[-0.065em] md:text-[5.6vw]">
                  LATHA
                  <br />

                  INDRANI
                  <br />

                  <span className="text-[#ef3340]">
                    BUSIREDDY
                  </span>
                </h3>
              </motion.div>

              <div className="mt-8 h-px max-w-md bg-white/10" />

              <p className="mt-7 text-lg font-medium text-white">
                Olympiad Brainiac 2025
              </p>

              <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
                Internship at Jamboree and winner of a GMAT course.
              </p>
            </div>

          </div>
        </motion.div>

        {/* 2026 */}

        <motion.div
          style={{
            opacity: opacity2026,
            x: x2026,
            scale: scale2026,
          }}
          className="absolute inset-0 z-30"
        >
          <div className="mx-auto grid h-full max-w-[1500px] items-center gap-12 px-6 pt-16 md:grid-cols-[0.95fr_1.05fr] md:px-10">

            {/* IMAGE */}

            <div className="relative flex h-[76vh] items-end justify-center">
              <div className="absolute bottom-[15%] left-1/2 h-[48%] w-[48%] -translate-x-1/2 rounded-full bg-[#ef3340]/12 blur-[100px]" />

              <Image
                src="/winners/winner-2026.webp"
                alt="Shrika Rana"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
                className="object-contain object-bottom"
              />
            </div>

            {/* DETAILS */}

            <div className="text-center md:text-left">
              <p className="text-xs uppercase tracking-[0.4em] text-[#ef3340]">
                2026 / Winner
              </p>

              <motion.div
                style={{
                  y: name2026Y,
                  opacity: name2026Opacity,
                }}
              >
                <h3 className="mt-6 text-[12vw] font-black leading-[0.94] tracking-[-0.065em] md:text-[6.3vw]">
                  SHRIKA
                  <br />

                  <span className="text-[#ef3340]">
                    RANA
                  </span>
                </h3>
              </motion.div>

              <div className="mt-8 h-px max-w-md bg-white/10" />

              <p className="mt-7 text-lg font-medium text-white">
                Olympiad Brainiac 2026
              </p>

              <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
                Olympiad 2026 winner with an internship opportunity at Innomatics.
              </p>
            </div>

          </div>
        </motion.div>

        {/* 2027 */}

        <motion.div
          style={{
            opacity: opacity2027,
            x: x2027,
            scale: scale2027,
          }}
          className="absolute inset-0 z-40"
        >
          <div className="mx-auto grid h-full max-w-[1500px] items-center gap-8 px-6 pt-16 md:grid-cols-[0.95fr_1.05fr] md:px-10">

            {/* VECTOR */}

            <div className="relative flex h-[72vh] items-end justify-center">
              <div className="absolute bottom-[15%] left-1/2 h-[48%] w-[48%] -translate-x-1/2 rounded-full bg-[#ef3340]/12 blur-[100px]" />

              <Image
                src="/winners/whos-next.webp"
                alt="Are You The One?"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
                className="object-contain object-bottom"
              />
            </div>

            {/* DETAILS */}

            <motion.div
              style={{
                y: futureTextY,
                opacity: futureTextOpacity,
              }}
              className="text-center md:text-left"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-[#ef3340]">
                The Legacy Continues
              </p>

              <h2 className="mt-6 font-black tracking-[-0.07em]">
                <span className="block text-[10vw] leading-[0.9] md:text-[5.4vw]">
                  ARE YOU THE
                </span>

                <span className="mt-2 block text-[18vw] leading-[0.8] text-[#ef3340] md:text-[9vw]">
                  ONE?
                </span>
              </h2>

              <div className="mt-8 h-px max-w-md bg-white/10" />

              <p className="mt-7 max-w-md text-sm leading-7 text-neutral-500 md:text-base">
                The next Olympiad champion has not been crowned yet.
                That name could be yours.
              </p>

              <a
                href={REGISTRATION_URL}
                className="mt-9 inline-flex bg-[#ef3340] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition duration-300 hover:scale-[1.04]"
              >
                Enter The Challenge ↗
              </a>
            </motion.div>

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

          <div className="mt-4 flex justify-between text-[9px] uppercase tracking-[0.3em] text-neutral-600">
            <span>2025</span>
            <span>2026</span>
            <span>2027</span>
          </div>
        </div>

      </div>
    </section>
  );
}