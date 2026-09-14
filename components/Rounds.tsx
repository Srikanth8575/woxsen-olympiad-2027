"use client";

import { motion } from "framer-motion";

const syllabusItems = [
  "Pattern Recognition",
  "Logical Puzzles",
  "Visual & Non-Verbal Reasoning",
  "Analytical Reasoning",
  "Coding-Decoding & Rule Discovery",
  "Critical Thinking / Situation-Based Reasoning",
];

const round2Focus = [
  "Communication Skills",
  "Teamwork",
  "Logical Expression of Ideas",
  "Leadership & Collaboration",
];

const round3Focus = [
  "Strategic Thinking",
  "Fast Decision-Making",
  "Pattern-Based Problem-Solving",
  "Performance Under Pressure",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Rounds() {
  return (
    <section
      id="rounds"
      className="relative overflow-hidden bg-black px-5 py-20 text-white md:px-10 md:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-8%] top-[10%] h-[360px] w-[360px] rounded-full bg-[#ef3340]/8 blur-[140px]" />

        <div className="absolute right-[-8%] top-[42%] h-[420px] w-[420px] rounded-full bg-[#ef3340]/10 blur-[150px]" />

        <div className="absolute left-[25%] bottom-[4%] h-[300px] w-[300px] rounded-full bg-[#ef3340]/6 blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.018] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:90px_90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1480px]">
        {/* =====================================================
            SECTION INTRO
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ef3340]">
              03 / The Challenge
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
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
                Three Different Challenges
              </p>

              <h2 className="mt-5 text-[14vw] font-black leading-[0.98] tracking-[-0.06em] sm:text-[10vw] md:text-[7.5vw] md:leading-[1.02] md:tracking-[-0.07em] lg:text-[5.8vw]">
              THINK.
               <br />
               SPEAK.
             <br />
            <span className="text-[#ef3340]">STRATEGIZE.</span>
          </h2>
            </div>

            <p className="max-w-[560px] text-base leading-8 text-neutral-400 md:text-lg">
              Each stage is designed differently — from online analytical
              assessment to group discussion and immersive logical gaming.
            </p>
          </div>
        </motion.div>

        {/* =====================================================
            ROUND 01
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mb-20 md:mb-28"
        >
          {/* ROUND HEADER */}
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#ef3340]">
                Round 01
              </p>

              <h3 className="mt-3 text-[10vw] font-black leading-[0.98] tracking-[-0.05em] sm:text-4xl md:text-6xl">
                ANALYTICAL &
                <br />
                REASONING QUEST
              </h3>
            </div>

            <div className="text-left md:text-right">
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-600">
                Online Proctored Assessment
              </p>

              <p className="mt-2 text-lg font-semibold text-neutral-300">
                December 2026
              </p>
            </div>
          </div>

          {/* ROUND 1 MAIN */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* SCHOOL */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.025] p-5 sm:p-6 md:rounded-[28px] md:p-9"
            >
              <div className="absolute right-[-50px] top-[-50px] h-40 w-40 rounded-full bg-[#ef3340]/0 blur-[70px] transition-all duration-500 group-hover:bg-[#ef3340]/12" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                    Phase 01
                  </span>

                  <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-neutral-500">
                    School
                  </span>
                </div>

                <h4 className="mt-6 text-3xl font-black tracking-[-0.04em]">
                  Phase 1 — School
                </h4>

                <div className="mt-7 space-y-4 text-sm leading-7 text-neutral-400 md:text-base">
                  <p>
                    <span className="font-semibold text-white">
                      Online Proctor Format:
                    </span>{" "}
                    60-minute aptitude and logic assessment.
                  </p>

                  <p>
                    <span className="font-semibold text-white">
                      Eligibility:
                    </span>{" "}
                    School students up to 12th class.
                  </p>

                  <p className="text-neutral-500">
                    Tentative exam schedule: December 2026
                  </p>
                </div>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                    Syllabus
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {syllabusItems.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.45,
                          delay: 0.05 * index,
                        }}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef3340]" />

                        <p className="text-sm leading-6 text-neutral-400">
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* COLLEGE */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.025] p-5 sm:p-6 md:rounded-[28px] md:p-9"
            >
              <div className="absolute right-[-50px] top-[-50px] h-40 w-40 rounded-full bg-[#ef3340]/0 blur-[70px] transition-all duration-500 group-hover:bg-[#ef3340]/12" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                    Phase 02
                  </span>

                  <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-neutral-500">
                    College
                  </span>
                </div>

                <h4 className="mt-6 text-3xl font-black tracking-[-0.04em]">
                  Phase 2 — College
                </h4>

                <div className="mt-7 space-y-4 text-sm leading-7 text-neutral-400 md:text-base">
                  <p>
                    <span className="font-semibold text-white">
                      Eligibility:
                    </span>{" "}
                    College students — UG / PG.
                  </p>

                  <p className="text-neutral-500">
                    Tentative exam schedule: December 2026
                  </p>
                </div>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                    Syllabus
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {syllabusItems.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.45,
                          delay: 0.05 * index,
                        }}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef3340]" />

                        <p className="text-sm leading-6 text-neutral-400">
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* WORKSHOP STRIP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 overflow-hidden rounded-[24px] border border-[#ef3340]/20 bg-[#ef3340]/[0.06]"
          >
            <div className="grid gap-6 p-6 md:grid-cols-[0.22fr_0.78fr] md:items-center md:p-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                  Workshop
                </span>

                <p className="mt-2 text-2xl font-black tracking-[-0.03em]">
                  27 JAN 2027
                </p>
              </div>

              <p className="text-sm leading-7 text-neutral-300 md:text-base">
                Workshop for school students on Career Advancement, Options,
                and Experiencing University Life.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* =====================================================
            ROUND 02
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mb-20 md:mb-28"
        >
          {/* HEADER */}
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#ef3340]">
                Round 02
              </p>

              <h3 className="mt-3 text-[10vw] font-black leading-[0.98] tracking-[-0.05em] sm:text-4xl md:text-6xl">
                TEAM DECISION
                <br />
                DYNAMICS
              </h3>
            </div>

            <div className="text-left md:text-right">
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-600">
                On-Campus Group Discussion
              </p>

              <p className="mt-2 text-lg font-semibold text-neutral-300">
                28 January 2027
              </p>
            </div>
          </div>

          {/* MAIN LAYOUT */}
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* EXPERIENCE */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.025] p-7 md:p-10"
            >
              <div className="absolute right-[-80px] top-[-80px] h-60 w-60 rounded-full bg-[#ef3340]/10 blur-[95px]" />

              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                  Group Discussion
                </span>

                <h4 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.05em] md:text-5xl">
                  On-Campus
                  <br />
                  Group Discussion
                </h4>

                <p className="mt-6 max-w-[620px] text-base leading-8 text-neutral-400">
                  Participants take part in an on-campus discussion where
                  communication, collaboration and decision-making are tested
                  in real time.
                </p>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-sm text-neutral-400">
                    <span className="font-semibold text-white">Date:</span>{" "}
                    28 January 2027
                  </p>

                  <p className="mt-3 text-sm text-neutral-400">
                    <span className="font-semibold text-white">Format:</span>{" "}
                    On-campus group discussion
                  </p>
                </div>
              </div>
            </motion.div>

            {/* FOCUS AREAS */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[30px] border border-white/10 bg-white/[0.02] p-7 md:p-9"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                Focus Areas
              </p>

              <div className="mt-6 space-y-4">
                {round2Focus.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 * index,
                    }}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 border-b border-white/10 pb-4 last:border-b-0"
                  >
                    <span className="text-xs font-semibold text-[#ef3340]">
                      0{index + 1}
                    </span>

                    <p className="text-base font-medium text-neutral-300">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* WORKSHOP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.12,
            }}
            className="mt-6 rounded-[24px] border border-[#ef3340]/20 bg-[#ef3340]/[0.06] p-6 md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-[0.25fr_0.75fr] md:items-center">
              <div>
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                  Workshop
                </span>

                <p className="mt-2 text-2xl font-black">
                  27 JAN 2027
                </p>
              </div>

              <p className="text-sm leading-7 text-neutral-300 md:text-base">
                Workshop for school students on Career Advancement, Options,
                and Experiencing University Life.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* =====================================================
            ROUND 03
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative"
        >
          {/* HEADER */}
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#ef3340]">
                Round 03
              </p>

              <h3 className="mt-3 text-[10vw] font-black leading-[0.98] tracking-[-0.05em] sm:text-4xl md:text-6xl">
                ADVANCED
                <br />
                PUZZLE MARATHON
              </h3>
            </div>

            <div className="text-left md:text-right">
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-600">
                Logical Gaming
              </p>

              <p className="mt-2 text-lg font-semibold text-neutral-300">
                28 January 2027
              </p>
            </div>
          </div>

          {/* STRATEGY MAIN */}
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            {/* FOCUS LIST */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[30px] border border-white/10 bg-white/[0.02] p-7 md:p-9"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                Focus Areas
              </p>

              <div className="mt-6 space-y-4">
                {round3Focus.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 * index,
                    }}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 border-b border-white/10 pb-4 last:border-b-0"
                  >
                    <span className="text-xs font-semibold text-[#ef3340]">
                      0{index + 1}
                    </span>

                    <p className="text-base font-medium text-neutral-300">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* GAMING EXPERIENCE */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.025] p-7 md:p-10"
            >
              <div className="absolute right-[-70px] bottom-[-60px] h-64 w-64 rounded-full bg-[#ef3340]/10 blur-[100px]" />

              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                  Strategy Arena
                </span>

                <h4 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.05em] md:text-5xl">
                  On-Campus
                  <br />
                  Logical Gaming Round
                </h4>

                <p className="mt-6 max-w-[640px] text-base leading-8 text-neutral-400">
                  Participants enter an immersive logical gaming environment
                  where strategic thinking, speed and decision-making are
                  challenged under pressure.
                </p>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-sm text-neutral-400">
                    <span className="font-semibold text-white">Date:</span>{" "}
                    28 January 2027
                  </p>

                  <p className="mt-3 text-sm text-neutral-400">
                    <span className="font-semibold text-white">Format:</span>{" "}
                    On-campus logical gaming round
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* WORKSHOP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.12,
            }}
            className="mt-6 rounded-[24px] border border-[#ef3340]/20 bg-[#ef3340]/[0.06] p-6 md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-[0.25fr_0.75fr] md:items-center">
              <div>
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#ef3340]">
                  Workshop
                </span>

                <p className="mt-2 text-2xl font-black">
                  27 JAN 2027
                </p>
              </div>

              <p className="text-sm leading-7 text-neutral-300 md:text-base">
                Workshop for school students on Career Advancement, Options,
                and Experiencing University Life.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* =====================================================
            FINAL STATEMENT
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-24 border-t border-white/10 pt-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[820px] text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">
              Three challenges.
              <span className="text-[#ef3340]">
                {" "}
                Three different ways to prove yourself.
              </span>
            </p>

            <p className="text-[9px] uppercase tracking-[0.35em] text-neutral-600">
              Woxsen National Olympiad 2027
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}