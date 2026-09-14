"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { MouseEvent } from "react";

const testimonials = [
  {
    number: "01",
    name: "Shrika Rana",
    achievement: "Winner — Woxsen Olympiad 2026",
    highlight: "Internship at Innomatics",
    image: "/testimonials/shrika-rana.webp",
    quote:
      "Winning the Woxsen Olympiad 2026 was an incredible experience that challenged me to think differently, perform under pressure and believe in my abilities. The opportunity to earn an internship at Innomatics made the journey even more rewarding and gave me valuable exposure for my future.",
  },
  {
    number: "02",
    name: "Archika Ram",
    achievement: "Runner-Up — Woxsen Olympiad",
    highlight: "Olympiad Runner-Up",
    image: "/testimonials/archika-ram.webp",
    quote:
      "The Woxsen Olympiad gave me an exciting platform to challenge my thinking, improve my problem-solving skills and compete with talented students. Becoming a runner-up was a proud moment and an experience that encouraged me to keep learning, improving and aiming higher.",
  },
  {
    number: "03",
    name: "Mahek Saxena",
    achievement: "Second Runner-Up — Woxsen Olympiad",
    highlight: "National-Level Recognition",
    image: "/testimonials/mahek-saxena.webp",
    quote:
      "The Olympiad pushed me beyond conventional learning and gave me the opportunity to test my skills in a competitive environment. Being recognised as the Second Runner-Up was a memorable achievement that strengthened my confidence and motivated me to take on bigger challenges.",
  },
  {
    number: "04",
    name: "Latha Indrani Busireddy",
    achievement: "Winner — Woxsen Olympiad 2025",
    highlight: "Jamboree Internship + GMAT Course",
    image: "/testimonials/latha-indrani.webp",
    quote:
      "Participating in the Woxsen Olympiad was a rewarding experience that helped me challenge myself and grow in confidence. Winning the Olympiad, along with earning an internship at Jamboree and a GMAT course, opened up valuable opportunities for my learning and future career. It was a memorable milestone in my journey.",
  },
  {
    number: "05",
    name: "Rudrapratap Singh Ujjwal",
    achievement: "Second Runner-Up — Woxsen Olympiad",
    highlight: "CAT Coupon Winner",
    image: "/testimonials/rudrapratap-singh.webp",
    quote:
      "Participating in the Woxsen Olympiad was a valuable experience that challenged me to think critically and perform with confidence. Being the second runner-up and winning a CAT coupon made the experience even more rewarding. It motivated me to keep developing my skills and work towards my future goals.",
  },
  {
    number: "06",
    name: "Tanmaiyi V",
    achievement: "First Runner-Up — Woxsen Olympiad",
    highlight: "IELTS Course Winner",
    image: "/testimonials/tanmaiyi-v.webp",
    quote:
      "Participating in the competition gave me an opportunity to challenge myself and grow with confidence. Being recognised as the First Runner-Up and winning an IELTS course was a memorable achievement that motivated me to aim higher and make the most of every opportunity.",
  },
];

type Testimonial = (typeof testimonials)[number];

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, {
    stiffness: 180,
    damping: 22,
  });

  const rotateY = useSpring(rawRotateY, {
    stiffness: 180,
    damping: 22,
  });

  const spotlight = useMotionTemplate`
    radial-gradient(
      320px circle at ${mouseX}% ${mouseY}%,
      rgba(239,51,64,0.16),
      transparent 70%
    )
  `;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;

    mouseX.set(xPercent);
    mouseY.set(yPercent);

    const rotateYValue = ((x / rect.width) - 0.5) * 5;
    const rotateXValue = ((y / rect.height) - 0.5) * -5;

    rawRotateX.set(rotateXValue);
    rawRotateY.set(rotateYValue);
  }

  function handleMouseLeave() {
    rawRotateX.set(0);
    rawRotateY.set(0);

    mouseX.set(50);
    mouseY.set(50);
  }

  return (
    <motion.article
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
        amount: 0.15,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      whileHover={{
        y: -10,
        scale: 1.018,
        zIndex: 30,
      }}
      className="group relative flex min-h-[540px] min-w-[84vw] snap-center flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#080808] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.35)] transition-colors duration-500 hover:border-[#ef3340]/30 sm:min-w-[72vw] sm:p-6 md:min-h-[575px] md:min-w-0 md:rounded-[30px] md:p-8"
    >
      {/* CURSOR SPOTLIGHT */}
      <motion.div
        style={{
          background: spotlight,
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* SOFT TOP GLOW */}
      <motion.div
        animate={{
          opacity: [0.05, 0.12, 0.05],
          scale: [0.92, 1.06, 0.92],
        }}
        transition={{
          duration: 5 + index * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-16 -top-20 h-[250px] w-[250px] rounded-full bg-[#ef3340]/20 blur-[95px]"
      />

      {/* LARGE BACKGROUND NUMBER */}
      <motion.span
        animate={{
          y: [0, -5, 0],
          opacity: [0.035, 0.065, 0.035],
        }}
        transition={{
          duration: 5.5 + index * 0.35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-3 top-4 text-[110px] font-black leading-none tracking-[-0.08em] text-white"
      >
        {testimonial.number}
      </motion.span>

      {/* GIANT QUOTE */}
      <motion.span
        animate={{
          y: [0, -6, 0],
          rotate: [0, 1, 0],
        }}
        transition={{
          duration: 5.4 + index * 0.3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-1 top-[130px] text-[150px] font-black leading-none text-white/[0.025] transition-colors duration-500 group-hover:text-[#ef3340]/[0.06]"
      >
        “
      </motion.span>

      {/* TOP INDEX */}
      <div className="relative z-10 flex items-center gap-3">
        <span className="h-[6px] w-[6px] rounded-full bg-[#ef3340]" />

        <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-neutral-500">
          Student Story
        </span>

        <span className="ml-auto text-[9px] tracking-[0.28em] text-neutral-700">
          {testimonial.number} / 06
        </span>
      </div>

      {/* PROFILE */}
      <div className="relative z-10 mt-9 flex items-center gap-5">
        <motion.div
          animate={{
            y: [0, -4, 0, 3, 0],
          }}
          transition={{
            duration: 4.8 + index * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative shrink-0"
        >
          {/* OUTER RING */}
          <div className="absolute -inset-[5px] rounded-full border border-white/[0.07] transition-all duration-500 group-hover:border-[#ef3340]/30 group-hover:scale-110" />

          {/* PHOTO POP */}
          <motion.div
            whileHover={{
              scale: 1.14,
              y: -5,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
            }}
            className="relative h-[98px] w-[98px] cursor-pointer overflow-hidden rounded-full bg-neutral-900"
          >
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              fill
              sizes="100px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.08]"
            />

            {/* PHOTO LIGHT */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/[0.04]" />
          </motion.div>

          {/* STATUS DOT */}
          <motion.span
            animate={{
              scale: [1, 1.35, 1],
              opacity: [0.55, 1, 0.55],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1 right-0 h-[14px] w-[14px] rounded-full border-[3px] border-[#080808] bg-[#ef3340] shadow-[0_0_15px_rgba(239,51,64,0.8)]"
          />
        </motion.div>

        {/* NAME */}
        <div className="min-w-0">
          <h3 className="text-xl font-black leading-[1.03] tracking-[-0.045em] md:text-[25px]">
            {testimonial.name}
          </h3>

          <p className="mt-2 max-w-[270px] text-[9px] uppercase leading-5 tracking-[0.15em] text-neutral-500">
            {testimonial.achievement}
          </p>
        </div>
      </div>

      {/* ACHIEVEMENT */}
      <div className="relative z-10 mt-7">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 transition-all duration-500 group-hover:border-[#ef3340]/25 group-hover:bg-[#ef3340]/[0.05]">
          <span className="relative flex h-[6px] w-[6px]">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef3340] opacity-30" />
            <span className="relative inline-flex h-[6px] w-[6px] rounded-full bg-[#ef3340]" />
          </span>

          <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-neutral-400">
            {testimonial.highlight}
          </span>
        </div>
      </div>

      {/* TESTIMONIAL */}
      <div className="relative z-10 mt-8 flex-1">
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-9 bg-[#ef3340] transition-all duration-500 group-hover:w-20" />

          <span className="text-[8px] uppercase tracking-[0.3em] text-neutral-700 transition-colors duration-500 group-hover:text-neutral-500">
            Their Experience
          </span>
        </div>

        <motion.p
          whileHover={{
            y: -3,
          }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 20,
          }}
          className="mt-6 text-[14px] font-medium leading-[1.85] text-neutral-300 transition-colors duration-500 group-hover:text-white md:text-[15px]"
        >
          “{testimonial.quote}”
        </motion.p>
      </div>

      {/* FOOTER */}
      <div className="relative z-10 mt-9 flex items-center justify-between border-t border-white/[0.08] pt-5">
        <span className="text-[8px] uppercase tracking-[0.28em] text-neutral-700">
          Woxsen National Olympiad
        </span>

        <motion.div
          whileHover={{
            rotate: 45,
            scale: 1.15,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 18,
          }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-sm text-[#ef3340] transition-colors duration-300 group-hover:border-[#ef3340]/30 group-hover:bg-[#ef3340]/5"
        >
          ↗
        </motion.div>
      </div>

      {/* LEFT HOVER EDGE */}
      <div className="absolute bottom-0 left-0 top-0 w-[2px] origin-bottom scale-y-0 bg-gradient-to-t from-[#ef3340] via-[#ef3340]/60 to-transparent transition-transform duration-500 group-hover:scale-y-100" />

      {/* BOTTOM HOVER EDGE */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#ef3340] via-[#ef3340]/60 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
    </motion.article>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-black px-5 py-20 text-white md:px-10 md:py-36"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{
            opacity: [0.05, 0.13, 0.05],
            scale: [0.95, 1.08, 0.95],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-[12%] h-[520px] w-[520px] rounded-full bg-[#ef3340]/10 blur-[180px]"
        />

        <motion.div
          animate={{
            opacity: [0.04, 0.11, 0.04],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-[3%] h-[540px] w-[540px] rounded-full bg-[#ef3340]/10 blur-[190px]"
        />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.016] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:90px_90px]" />

        {/* BIG BACKGROUND TEXT */}
        <div className="absolute left-1/2 top-[37%] -translate-x-1/2 whitespace-nowrap text-[17vw] font-black leading-none tracking-[-0.08em] text-white/[0.012]">
          VOICES
        </div>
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
          className="flex items-center gap-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ef3340]">
            05 / Student Testimonials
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
        <div className="mt-9 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
              Straight From The Students
            </p>

            <h2 className="mt-5 text-[13vw] font-black leading-[0.89] tracking-[-0.07em] sm:text-[10vw] md:text-[7.5vw] lg:text-[5.8vw]">
              REAL
              <br />

              <span className="text-[#ef3340]">
                STORIES.
              </span>
            </h2>
          </motion.div>

          <motion.div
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
            className="max-w-[560px] pb-1"
          >
            <p className="text-base leading-8 text-neutral-400 md:text-lg">
              From challenging themselves to unlocking new opportunities,
              discover what the Olympiad experience meant to the students who
              stepped into the arena.
            </p>

            <div className="mt-7 flex items-center gap-4">
              <span className="h-[6px] w-[6px] rounded-full bg-[#ef3340] shadow-[0_0_12px_rgba(239,51,64,0.8)]" />

              <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-600">
                Six Students • Six Journeys • One Experience
              </span>
            </div>
          </motion.div>
        </div>

        {/* TESTIMONIALS */}
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:mt-20 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* ENDING STATEMENT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mt-16 overflow-hidden border-y border-white/[0.08] py-12 md:mt-24 md:py-20"
        >
          {/* GIANT QUOTE */}
          <motion.span
            animate={{
              y: [0, -10, 0],
              rotate: [0, 1, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-3 -top-20 text-[320px] font-black leading-none text-white/[0.018]"
          >
            ”
          </motion.span>

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#ef3340]">
                The Olympiad Experience
              </span>

              <p className="mt-5 max-w-[1100px] text-3xl font-semibold leading-[1.08] tracking-[-0.045em] md:text-5xl lg:text-[58px]">
                They came to compete.
                <br />

                <span className="text-neutral-500">
                  They left with{" "}
                </span>

                <span className="text-[#ef3340]">
                  more.
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3 pb-2">
              <motion.span
                animate={{
                  scale: [1, 1.45, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-2 w-2 rounded-full bg-[#ef3340] shadow-[0_0_18px_rgba(239,51,64,0.9)]"
              />

              <span className="whitespace-nowrap text-[9px] uppercase tracking-[0.35em] text-neutral-600">
                Stories That Inspire
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}