"use client";

import { motion } from "framer-motion";

const REGISTRATION_URL = "https://wouolympiad.woxsen.edu.in";

export default function RegisterCTA() {
  return (
    <section
      id="register"
      className="relative overflow-hidden bg-black px-5 py-20 text-white md:px-10 md:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        {/* LARGE RED GLOW */}
        <motion.div
          animate={{
            opacity: [0.08, 0.16, 0.08],
            scale: [0.95, 1.08, 0.95],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef3340]/20 blur-[190px]"
        />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.014] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:100px_100px]" />

        {/* GIANT BACKGROUND TEXT */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[20vw] font-black leading-none tracking-[-0.09em] text-white/[0.012]">
          2027
        </div>

        {/* TOP RED LINE */}
        <div className="absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#ef3340]/40 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* SECTION LABEL */}
        <motion.div
          initial={{
            opacity: 0,
            y: 18,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex items-center justify-center gap-2 sm:gap-4"
        >
          <div className="h-px w-8 bg-[#ef3340]/50 sm:w-16" />

          <span className="text-center text-[8px] font-semibold uppercase tracking-[0.24em] text-[#ef3340] sm:text-[9px] sm:tracking-[0.4em]">
            07 / Woxsen National Olympiad 2027
          </span>

          <div className="h-px w-8 bg-[#ef3340]/50 sm:w-16" />
        </motion.div>

        {/* MAIN CTA */}
        <div className="mx-auto mt-10 max-w-[1300px] text-center md:mt-14">
          {/* SMALL COPY */}
          <motion.p
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="text-[11px] font-medium uppercase tracking-[0.35em] text-neutral-500"
          >
            Your Challenge Starts Here
          </motion.p>

          {/* HUGE HEADING */}
          <motion.h2
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 text-[18vw] font-black leading-[0.86] tracking-[-0.07em] sm:text-[12vw] md:mt-7 md:text-[8.5vw] md:leading-[0.82] md:tracking-[-0.075em] lg:text-[7vw]"
          >
            ARE YOU
            <br />

            <span className="text-[#ef3340]">
              READY?
            </span>
          </motion.h2>

          {/* SUPPORTING COPY */}
          <motion.p
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            className="mx-auto mt-7 max-w-[340px] text-sm leading-7 text-neutral-400 sm:max-w-[500px] md:mt-9 md:max-w-[680px] md:text-lg md:leading-8"
          >
            Challenge your thinking. Compete with the best.
            <br className="hidden md:block" />
            Make your mark at Woxsen National Olympiad 2027.
          </motion.p>

          {/* DATE */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.4,
            }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5 md:mt-9"
          >
            <div className="flex items-center gap-3">
              <span className="h-[5px] w-[5px] rounded-full bg-[#ef3340]" />

              <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-neutral-500">
                27–28 January 2027
              </span>
            </div>

            <span className="hidden h-4 w-px bg-white/10 sm:block" />

            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-neutral-500">
              Hyderabad
            </span>
          </motion.div>

          {/* REGISTER BUTTON */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.75,
              delay: 0.5,
            }}
            className="mt-9 flex justify-center md:mt-12"
          >
            <motion.a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.045,
              }}
              whileTap={{
                scale: 0.98,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
              className="group relative flex w-full max-w-[300px] items-center justify-between gap-5 overflow-hidden rounded-full bg-[#ef3340] px-6 py-4 md:w-auto md:max-w-none md:gap-8 md:px-10 md:py-6"
            >
              {/* BUTTON LIGHT SWEEP */}
              <div className="absolute -left-[80px] top-[-40%] h-[180%] w-[70px] rotate-[20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 group-hover:left-[120%]" />

              <span className="relative z-10 text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                Register Now
              </span>

              <motion.span
                whileHover={{
                  rotate: 45,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black text-lg text-white"
              >
                ↗
              </motion.span>
            </motion.a>
          </motion.div>

          {/* TAGLINE */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.65,
            }}
            className="mt-9"
          >
            <span className="text-[8px] font-medium uppercase tracking-[0.4em] text-neutral-700">
              Challenge. Compete. Conquer.
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CINEMATIC LINE */}
        <motion.div
          initial={{
            scaleX: 0,
          }}
          whileInView={{
            scaleX: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-24 origin-center border-t border-white/[0.07]"
        />

        <div className="mt-5 flex items-center justify-between">
          <span className="text-[8px] uppercase tracking-[0.3em] text-neutral-700">
            Woxsen University
          </span>

          <div className="flex items-center gap-3">
            <motion.span
              animate={{
                opacity: [0.35, 1, 0.35],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-[5px] w-[5px] rounded-full bg-[#ef3340]"
            />

            <span className="text-[8px] uppercase tracking-[0.3em] text-neutral-700">
              Hyderabad • India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}