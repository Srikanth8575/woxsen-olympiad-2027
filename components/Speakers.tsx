"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const speakers = [
  {
    number: "01",
    name: "V. V. Lakshmi Narayana (JD)",
    designation:
      "IPS (Retd.) | Former Joint Director, CBI | Former ADGP, Maharashtra | Tenant Farmer",
    image: "/speakers/vv-lakshmi-narayana.png",
  },
  {
    number: "02",
    name: "Dr. Sriranga Narasimha Gandhi Aryavalli",
    designation:
      "Vice President & Head of Information Security, Jio Platforms",
    image: "/speakers/sriranga-narasimha.png",
  },
  {
    number: "03",
    name: "Dr. Ashwani Rana, Ph.D.",
    designation: "CEO, Vanix Technologies",
    image: "/speakers/ashwani-rana.png",
  },
  {
    number: "04",
    name: "Meraj Faheem",
    designation:
      "CEO, Telangana Innovation Cell (TGIC), Government of Telangana",
    image: "/speakers/meraj-faheem.png",
  },
  {
    number: "05",
    name: "Devi Prasad Dash, SHRM-SCP, CPHR, ODCP",
    designation:
      "Chief Human Resources Officer, Apollo Health and Lifestyle Limited",
    image: "/speakers/devi-prasad-dash.png",
  },
];

export default function Speakers() {
  return (
    <section
      id="speakers"
      className="relative overflow-hidden bg-black px-5 py-20 text-white md:px-10 md:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        {/* LEFT GLOW */}
        <motion.div
          animate={{
            opacity: [0.08, 0.16, 0.08],
            scale: [0.95, 1.06, 0.95],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-8%] top-[18%] h-[400px] w-[400px] rounded-full bg-[#ef3340]/10 blur-[150px]"
        />

        {/* RIGHT GLOW */}
        <motion.div
          animate={{
            opacity: [0.08, 0.15, 0.08],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-8%] bottom-[8%] h-[440px] w-[440px] rounded-full bg-[#ef3340]/10 blur-[160px]"
        />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.018] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:90px_90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* SECTION LABEL */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex items-center gap-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ef3340]">
            04 / Speakers
          </span>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-px w-24 origin-left bg-[#ef3340]"
          />
        </motion.div>

        {/* INTRO */}
        <div className="mt-9 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
              Voices That Inspire
            </p>

            <h2 className="mt-5 text-[13vw] font-black leading-[0.9] tracking-[-0.07em] sm:text-[10vw] md:text-[7.5vw] lg:text-[5.8vw]">
              COOL
              <br />
              <span className="text-[#ef3340]">SPEAKERS.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="max-w-[540px] text-base leading-8 text-neutral-400 md:text-lg"
          >
            Five voices. Five perspectives. One platform for ideas, experience
            and inspiration.
          </motion.p>
        </div>

        {/* SPEAKERS */}
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:mt-20 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-5">
          {speakers.map((speaker, index) => (
            <motion.article
              key={speaker.name}
              initial={{
                opacity: 0,
                y: 45,
                scale: 0.96,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -12,
                scale: 1.025,
                zIndex: 20,
              }}
              className="group relative min-w-[82vw] snap-center overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02] sm:min-w-[70vw] md:min-w-0 md:rounded-[26px]"
            >
              {/* IMAGE AREA */}
              <div className="relative h-[320px] overflow-hidden sm:h-[360px] md:h-[420px]">
                {/* PULSING RED GLOW */}
                <motion.div
                  animate={{
                    opacity: [0.08, 0.2, 0.08],
                    scale: [0.9, 1.08, 0.9],
                  }}
                  transition={{
                    duration: 4.5 + index * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-[-15%] left-1/2 h-[250px] w-[250px] -translate-x-1/2 rounded-full bg-[#ef3340]/18 blur-[80px] transition-all duration-500 group-hover:bg-[#ef3340]/35"
                />

                {/* FLOATING IMAGE */}
                <motion.div
                  animate={{
                    y: [0, -7, 0, 5, 0],
                    rotate: [
                      0,
                      index % 2 === 0 ? 0.6 : -0.6,
                      0,
                      index % 2 === 0 ? -0.4 : 0.4,
                      0,
                    ],
                  }}
                  transition={{
                    duration: 5.2 + index * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0"
                >
                  {/* POPUP EFFECT */}
                  <motion.div
                    whileHover={{
                      scale: 1.16,
                      y: -12,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 18,
                    }}
                    className="absolute inset-0 cursor-pointer"
                  >
                    <Image
                      src={speaker.image}
                      alt={speaker.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className="object-contain object-bottom drop-shadow-[0_30px_55px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:drop-shadow-[0_45px_75px_rgba(239,51,64,0.28)]"
                    />
                  </motion.div>
                </motion.div>

                {/* DARK SHADE */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                {/* LARGE NUMBER */}
                <motion.span
                  animate={{
                    y: [0, -6, 0],
                    opacity: [0.045, 0.085, 0.045],
                  }}
                  transition={{
                    duration: 4.8 + index * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute right-4 top-3 text-[85px] font-black leading-none tracking-[-0.08em] text-white"
                >
                  {speaker.number}
                </motion.span>

                {/* SMALL NUMBER */}
                <motion.div
                  animate={{
                    x: [0, 3, 0],
                  }}
                  transition={{
                    duration: 3.5 + index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute left-4 top-4"
                >
                  <span className="text-[9px] font-semibold tracking-[0.3em] text-[#ef3340]">
                    {speaker.number}
                  </span>
                </motion.div>
              </div>

              {/* CONTENT */}
              <motion.div
                whileHover={{
                  y: -5,
                }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 20,
                }}
                className="relative z-10 min-h-[165px] p-5 md:min-h-[190px]"
              >
                <h3 className="text-xl font-black leading-[1.02] tracking-[-0.04em]">
                  {speaker.name}
                </h3>

                {/* RED LINE */}
                <div className="mt-4 h-[2px] w-7 bg-[#ef3340] transition-all duration-300 group-hover:w-[70px]" />

                <p className="mt-4 text-xs leading-6 text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                  {speaker.designation}
                </p>
              </motion.div>

              {/* BOTTOM HOVER LINE */}
              <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#ef3340] via-[#ef3340]/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </motion.article>
          ))}
        </div>

        {/* BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
          className="mt-16 border-t border-white/10 pt-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[900px] text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">
              Different voices.
              <span className="text-[#ef3340]">
                {" "}
                Equal impact.
              </span>
            </p>

            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#ef3340] shadow-[0_0_18px_rgba(239,51,64,0.9)]" />

              <span className="text-[9px] uppercase tracking-[0.35em] text-neutral-600">
                Ideas • People • Possibilities
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}