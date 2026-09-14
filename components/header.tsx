"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Rounds", href: "#rounds" },
  { label: "Winners", href: "#winners" },
  { label: "Speakers", href: "#speakers" },
  { label: "Partners", href: "#sponsors" },
];

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-[200] w-full px-3 pt-3 md:px-8 md:pt-5">

      <motion.div
        initial={{
          opacity: 0,
          y: -30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto flex max-w-[1500px] items-center justify-between rounded-[18px] border border-white/[0.10] bg-black/70 px-3 py-2.5 shadow-[0_20px_70px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:rounded-[22px] md:bg-black/65 md:px-5 md:py-3"
      >

        {/* LOGO */}
        <a
          href="#top"
          className="group relative flex shrink-0 items-center"
        >
          <Image
            src="/logo/olympiad-logo.png"
            alt="Woxsen National Olympiad"
            width={170}
            height={80}
            priority
            className="h-auto w-[88px] transition-transform duration-500 group-hover:scale-[1.04] sm:w-[100px] md:w-[145px]"
          />

          <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#ef3340] transition-all duration-500 group-hover:w-full" />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center rounded-full border border-white/[0.08] bg-white/[0.035] px-2 py-1.5 lg:flex">

          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative flex items-center gap-2 rounded-full px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.19em] text-neutral-400 transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
            >
              {/* NUMBER */}
              <span className="text-[8px] text-neutral-700 transition-colors group-hover:text-[#ef3340]">
                0{index + 1}
              </span>

              {/* LABEL */}
              <span>
                {item.label}
              </span>

              {/* ACTIVE/HOVER DOT */}
              <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-[#ef3340] transition-transform duration-300 group-hover:scale-100" />
            </a>
          ))}

        </nav>

        {/* REGISTER BUTTON */}
        <a
          href="https://wouolympiad.woxsen.edu.in"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden rounded-full bg-[#ef3340] px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-white sm:px-5 md:px-7 md:py-3.5 md:text-[10px] md:tracking-[0.18em]"
        >
          {/* HOVER BACKGROUND */}
          <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />

          <span className="relative z-10 flex items-center gap-2 transition-colors duration-500 group-hover:text-black md:gap-3">
            Register

            <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </span>
        </a>

      </motion.div>
    </header>
  );
}