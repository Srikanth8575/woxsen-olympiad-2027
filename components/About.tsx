"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "3",
    label: "Challenging Rounds",
    text: "Designed to test thinking, communication and strategy.",
  },
  {
    value: "₹1Crore",
    label: "Prize Pool",
    text: "Including cash prizes, scholarships and gifts.",
  },
  {
    value: "2",
    label: "Event Days",
    text: "A high-energy national-level competition experience.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black px-5 py-20 text-white md:px-10 md:py-36"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[10%] h-[420px] w-[420px] rounded-full bg-[#ef3340]/10 blur-[140px]" />

        <div className="absolute bottom-[-10%] right-[-8%] h-[500px] w-[500px] rounded-full bg-[#ef3340]/8 blur-[160px]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:90px_90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* TOP LABEL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-8 flex items-center gap-4 md:mb-10"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ef3340]">
            01 / About
          </span>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-px w-24 origin-left bg-[#ef3340]"
          />
        </motion.div>

        {/* MAIN LAYOUT */}
        <div className="grid items-start gap-10 md:gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">

          {/* LEFT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-medium uppercase tracking-[0.28em] text-neutral-500"
            >
              Woxsen National Olympiad 2027
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-5 max-w-[820px] text-[14vw] font-black leading-[0.88] tracking-[-0.06em] sm:text-[10vw] md:text-[7vw] md:leading-[0.84] md:tracking-[-0.065em] lg:text-[5.5vw]"
            >
              THINK
              <br />

              <span className="text-[#ef3340]">
                BEYOND
              </span>
              <br />

              THE
              <br />

              ORDINARY.
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mt-8 max-w-[670px] md:mt-10"
            >
              <div className="mb-6 h-px w-full bg-white/10" />

              <p className="text-base leading-7 text-neutral-300 md:text-xl md:leading-9">
                Woxsen National Olympiad is a platform built to challenge young
                minds through intelligence, innovation, communication and
                strategic thinking.
              </p>

              <p className="mt-5 max-w-[620px] text-sm leading-7 text-neutral-500 md:text-base md:leading-8">
                It brings together ambitious students from across the country
                and pushes them beyond textbook learning through competitive,
                real-world challenges.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* FEATURE CARD */}
            <motion.div
              whileHover={{
                y: -6,
              }}
              transition={{
                duration: 0.3,
              }}
              className="relative overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm sm:p-6 md:rounded-[28px] md:p-9"
            >
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#ef3340]/10 blur-[70px]" />

              <div className="relative z-10">
                <p className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                  The Experience
                </p>

                <h3 className="mt-5 text-3xl font-black leading-tight tracking-[-0.04em] md:text-4xl">
                  More Than
                  <br />
                  Just A Competition.
                </h3>

                <p className="mt-6 max-w-[520px] text-sm leading-7 text-neutral-400 md:text-base">
                  Every round is built to reveal how students think, adapt,
                  collaborate and perform under pressure.
                </p>

                <div className="mt-8 space-y-5">

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1,
                    }}
                    className="flex items-start gap-4 border-t border-white/10 pt-5"
                  >
                    <span className="mt-1 text-xs font-bold text-[#ef3340]">
                      01
                    </span>

                    <div>
                      <p className="font-semibold">
                        Think Smarter
                      </p>

                      <p className="mt-1 text-sm leading-6 text-neutral-500">
                        Analytical reasoning, observation and problem-solving.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2,
                    }}
                    className="flex items-start gap-4 border-t border-white/10 pt-5"
                  >
                    <span className="mt-1 text-xs font-bold text-[#ef3340]">
                      02
                    </span>

                    <div>
                      <p className="font-semibold">
                        Communicate Better
                      </p>

                      <p className="mt-1 text-sm leading-6 text-neutral-500">
                        Leadership, teamwork and real-time decision making.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3,
                    }}
                    className="flex items-start gap-4 border-t border-white/10 pt-5"
                  >
                    <span className="mt-1 text-xs font-bold text-[#ef3340]">
                      03
                    </span>

                    <div>
                      <p className="font-semibold">
                        Compete Strategically
                      </p>

                      <p className="mt-1 text-sm leading-6 text-neutral-500">
                        Immersive challenges that reward adaptability and strategy.
                      </p>
                    </div>
                  </motion.div>

                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* STATS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              whileHover={{
                y: -8,
                scale: 1.015,
              }}
              transition={{
                duration: 0.25,
              }}
              className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.025] p-5 sm:p-6 md:rounded-[24px] md:p-8"
            >
              {/* RED HOVER GLOW */}
              <div className="absolute right-[-40px] top-[-40px] h-32 w-32 rounded-full bg-[#ef3340]/0 blur-[50px] transition-all duration-500 group-hover:bg-[#ef3340]/15" />

              <div className="relative z-10">

                <div className="flex items-start justify-between">

                  <motion.p
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-5xl font-black tracking-[-0.06em] text-white md:text-6xl"
                  >
                    {stat.value}
                  </motion.p>

                  <span className="text-[10px] font-semibold text-[#ef3340]">
                    0{index + 1}
                  </span>

                </div>

                <div className="mt-7 h-px bg-white/10" />

                <p className="mt-5 text-lg font-semibold">
                  {stat.label}
                </p>

                <p className="mt-3 max-w-[340px] text-sm leading-6 text-neutral-500">
                  {stat.text}
                </p>

              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-14 flex flex-col gap-7 border-t border-white/10 pt-8 md:mt-20 md:flex-row md:items-end md:justify-between md:pt-10"
        >
          <p className="max-w-[820px] text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">
            Built for students who are ready to
            <span className="text-[#ef3340]">
              {" "}think differently.
            </span>
          </p>

          <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-600">
            Woxsen National Olympiad 2027
          </p>
        </motion.div>

      </div>
    </section>
  );
}