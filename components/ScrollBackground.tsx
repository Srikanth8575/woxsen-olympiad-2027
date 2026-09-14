"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export default function ScrollBackground() {
  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.42,
    restDelta: 0.0001,
  });

  /* =========================================================
     GLOBAL VISIBILITY

     Keeps the opening Hero cleaner, then gradually brings
     the abstract background into the rest of the website.
  ========================================================== */

  const globalOpacity = useTransform(
    progress,
    [0, 0.035, 0.075, 0.9, 1],
    [0, 0.25, 1, 1, 0.85]
  );

  /* =========================================================
     LEFT ABSTRACT FORM
  ========================================================== */

  const leftY = useTransform(
    progress,
    [0, 0.2, 0.45, 0.7, 1],
    ["-25vh", "10vh", "55vh", "18vh", "68vh"]
  );

  const leftX = useTransform(
    progress,
    [0, 0.35, 0.7, 1],
    ["-18vw", "-8vw", "-14vw", "-5vw"]
  );

  const leftRotate = useTransform(
    progress,
    [0, 0.5, 1],
    [-18, 12, -8]
  );

  const leftScale = useTransform(
    progress,
    [0, 0.5, 1],
    [0.85, 1.18, 0.95]
  );

  /* =========================================================
     RIGHT ABSTRACT FORM
  ========================================================== */

  const rightY = useTransform(
    progress,
    [0, 0.25, 0.55, 0.78, 1],
    ["70vh", "30vh", "-8vh", "42vh", "12vh"]
  );

  const rightX = useTransform(
    progress,
    [0, 0.4, 0.75, 1],
    ["76vw", "70vw", "80vw", "68vw"]
  );

  const rightRotate = useTransform(
    progress,
    [0, 0.5, 1],
    [22, -15, 10]
  );

  const rightScale = useTransform(
    progress,
    [0, 0.5, 1],
    [1.05, 0.85, 1.18]
  );

  /* =========================================================
     ORBIT 01
  ========================================================== */

  const orbitX = useTransform(
    progress,
    [0, 0.4, 0.7, 1],
    ["76vw", "68vw", "80vw", "71vw"]
  );

  const orbitY = useTransform(
    progress,
    [0, 0.4, 0.7, 1],
    ["-15vh", "28vh", "5vh", "50vh"]
  );

  const orbitRotate = useTransform(
    progress,
    [0, 1],
    [0, 260]
  );

  const orbitScale = useTransform(
    progress,
    [0, 0.5, 1],
    [0.8, 1.2, 0.9]
  );

  /* =========================================================
     ORBIT 02
  ========================================================== */

  const orbit2X = useTransform(
    progress,
    [0, 0.5, 1],
    ["-14vw", "-5vw", "0vw"]
  );

  const orbit2Y = useTransform(
    progress,
    [0, 0.5, 1],
    ["68vh", "18vh", "52vh"]
  );

  const orbit2Rotate = useTransform(
    progress,
    [0, 1],
    [160, -180]
  );

  /* =========================================================
     CONTOUR ART
  ========================================================== */

  const contourX = useTransform(
    progress,
    [0, 1],
    ["-18vw", "-2vw"]
  );

  const contourY = useTransform(
    progress,
    [0, 1],
    ["78vh", "5vh"]
  );

  const contourRotate = useTransform(
    progress,
    [0, 1],
    [-15, 22]
  );

  /* =========================================================
     DIAGONAL LIGHT
  ========================================================== */

  const beamY = useTransform(
    progress,
    [0, 0.5, 1],
    ["80vh", "18vh", "62vh"]
  );

  const beamX = useTransform(
    progress,
    [0, 0.5, 1],
    ["-30vw", "-10vw", "-22vw"]
  );

  const beamRotate = useTransform(
    progress,
    [0, 0.5, 1],
    [-18, 7, -12]
  );

  /* =========================================================
     VERTICAL ENERGY LINES
  ========================================================== */

  const line1Y = useTransform(
    progress,
    [0, 1],
    ["-50vh", "115vh"]
  );

  const line2Y = useTransform(
    progress,
    [0, 1],
    ["110vh", "-45vh"]
  );

  return (
    <>
      {/* MOBILE — LIGHTWEIGHT ABSTRACT BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden md:hidden"
      >
        <div className="absolute -left-28 top-[12%] h-72 w-72 rounded-full bg-[#ef3340]/18 blur-[110px]" />
        <div className="absolute -right-28 top-[48%] h-80 w-80 rounded-full bg-[#ef3340]/14 blur-[120px]" />
        <div className="absolute bottom-[8%] left-[18%] h-52 w-52 rounded-[44%_56%_61%_39%/58%_42%_58%_42%] border border-[#ef3340]/10 bg-[#ef3340]/[0.025] rotate-[-12deg]" />
        <div className="absolute right-[-90px] top-[18%] h-56 w-56 rounded-full border border-white/[0.04]" />
        <div className="absolute right-[-55px] top-[22%] h-40 w-40 rounded-full border border-[#ef3340]/10" />
        <div className="absolute inset-y-0 left-[12px] w-px bg-gradient-to-b from-transparent via-[#ef3340]/18 to-transparent" />
        <div className="absolute inset-y-0 right-[12px] w-px bg-gradient-to-b from-transparent via-white/[0.05] to-transparent" />
      </div>

      {/* DESKTOP — ORIGINAL SCROLL-CONTROLLED ABSTRACT ART */}
      <motion.div
        aria-hidden="true"
      style={{
        opacity: globalOpacity,

        /*
         * VERY IMPORTANT:
         *
         * The middle of the screen is transparent.
         * Abstract artwork becomes visible mainly around
         * the outer edges.
         */
        WebkitMaskImage:
          "radial-gradient(ellipse at center, transparent 0%, transparent 48%, rgba(0,0,0,0.12) 60%, black 78%, black 100%)",

        maskImage:
          "radial-gradient(ellipse at center, transparent 0%, transparent 48%, rgba(0,0,0,0.12) 60%, black 78%, black 100%)",
      }}
      className="pointer-events-none fixed inset-0 z-[60] hidden overflow-hidden md:block"
    >
      {/* =====================================================
          LEFT RED ATMOSPHERE
      ====================================================== */}

      <motion.div
        style={{
          x: leftX,
          y: leftY,
          rotate: leftRotate,
          scale: leftScale,
          willChange: "transform",
        }}
        className="absolute left-0 top-0 h-[760px] w-[520px]"
      >
        <div className="absolute inset-0 rounded-[42%_58%_66%_34%/55%_38%_62%_45%] bg-[#ef3340]/25 blur-[130px]" />

        <div className="absolute inset-[80px] rounded-[63%_37%_42%_58%/35%_61%_39%_65%] border border-[#ef3340]/25 bg-[#ef3340]/[0.035]" />

        <div className="absolute left-[32%] top-[8%] h-[80%] w-px rotate-[16deg] bg-gradient-to-b from-transparent via-[#ef3340]/50 to-transparent" />
      </motion.div>

      {/* =====================================================
          RIGHT ABSTRACT SCULPTURE
      ====================================================== */}

      <motion.div
        style={{
          x: rightX,
          y: rightY,
          rotate: rightRotate,
          scale: rightScale,
          willChange: "transform",
        }}
        className="absolute left-0 top-0 h-[660px] w-[470px]"
      >
        <div className="absolute inset-0 rounded-[66%_34%_52%_48%/36%_62%_38%_64%] bg-[#ef3340]/22 blur-[120px]" />

        <div className="absolute inset-[55px] rounded-[37%_63%_34%_66%/59%_35%_65%_41%] border border-white/[0.08]" />

        <div className="absolute inset-[120px] rounded-[55%_45%_68%_32%/43%_65%_35%_57%] border border-[#ef3340]/20" />
      </motion.div>

      {/* =====================================================
          LARGE RIGHT BROKEN ORBIT
      ====================================================== */}

      <motion.div
        style={{
          x: orbitX,
          y: orbitY,
          rotate: orbitRotate,
          scale: orbitScale,
          willChange: "transform",
        }}
        className="absolute left-0 top-0 h-[680px] w-[680px]"
      >
        <div className="absolute inset-0 rounded-full border border-[#ef3340]/20 [clip-path:polygon(0_0,100%_0,100%_68%,72%_68%,72%_100%,0_100%)]" />

        <div className="absolute inset-[75px] rounded-full border border-white/[0.07] [clip-path:polygon(0_0,68%_0,68%_28%,100%_28%,100%_100%,0_100%)]" />

        <div className="absolute inset-[155px] rounded-full border border-[#ef3340]/15" />

        <div className="absolute inset-[245px] rounded-full border border-white/[0.04]" />

        <div className="absolute left-1/2 top-[-5px] h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-[#ef3340] shadow-[0_0_28px_rgba(239,51,64,1)]" />

        <div className="absolute bottom-[10%] right-[12%] h-[5px] w-[5px] rounded-full bg-white/70" />
      </motion.div>

      {/* =====================================================
          LEFT BROKEN ORBIT
      ====================================================== */}

      <motion.div
        style={{
          x: orbit2X,
          y: orbit2Y,
          rotate: orbit2Rotate,
          willChange: "transform",
        }}
        className="absolute left-0 top-0 h-[440px] w-[440px]"
      >
        <div className="absolute inset-0 rounded-full border border-white/[0.07] [clip-path:polygon(0_0,100%_0,100%_62%,62%_62%,62%_100%,0_100%)]" />

        <div className="absolute inset-[58px] rounded-full border border-[#ef3340]/20" />

        <div className="absolute inset-[135px] rounded-full border border-white/[0.04]" />

        <div className="absolute right-[-4px] top-[35%] h-[8px] w-[8px] rounded-full bg-[#ef3340] shadow-[0_0_20px_rgba(239,51,64,0.9)]" />
      </motion.div>

      {/* =====================================================
          TOPOGRAPHIC / CONTOUR ABSTRACT ART
      ====================================================== */}

      <motion.svg
        style={{
          x: contourX,
          y: contourY,
          rotate: contourRotate,
          willChange: "transform",
        }}
        viewBox="0 0 700 700"
        className="absolute left-0 top-0 h-[680px] w-[680px] opacity-40"
      >
        <path
          d="M86 368C105 195 245 82 413 113C564 141 626 298 553 438C486 566 322 615 190 540C111 495 73 438 86 368Z"
          fill="none"
          stroke="#ef3340"
          strokeWidth="1.2"
        />

        <path
          d="M124 364C143 229 254 137 389 156C508 173 561 291 508 405C455 517 330 560 221 502C151 465 112 416 124 364Z"
          fill="none"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1"
        />

        <path
          d="M166 360C183 259 268 188 370 200C462 211 506 298 466 389C426 478 332 513 249 472C195 445 155 402 166 360Z"
          fill="none"
          stroke="#ef3340"
          strokeWidth="1"
        />

        <path
          d="M211 354C226 289 283 240 352 247C420 253 453 312 424 372C396 434 330 459 271 432C232 414 201 382 211 354Z"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1"
        />

        <path
          d="M259 349C269 310 303 280 348 284C390 288 410 324 393 362C376 400 335 415 299 398C273 387 252 366 259 349Z"
          fill="none"
          stroke="#ef3340"
          strokeWidth="1"
        />
      </motion.svg>

      {/* =====================================================
          CINEMATIC DIAGONAL RED BEAM
      ====================================================== */}

      <motion.div
        style={{
          x: beamX,
          y: beamY,
          rotate: beamRotate,
          willChange: "transform",
        }}
        className="absolute left-[-30%] top-0 h-[130px] w-[100vw] bg-gradient-to-r from-transparent via-[#ef3340]/15 to-transparent blur-[38px]"
      />

      {/* =====================================================
          MOVING VERTICAL ENERGY LINES
      ====================================================== */}

      <motion.div
        style={{ y: line1Y }}
        className="absolute left-[3%] top-0 h-[340px] w-px bg-gradient-to-b from-transparent via-[#ef3340]/60 to-transparent"
      />

      <motion.div
        style={{ y: line2Y }}
        className="absolute right-[3.5%] top-0 h-[300px] w-px bg-gradient-to-b from-transparent via-white/25 to-transparent"
      />

      {/* =====================================================
          EDGE ACCENT DETAILS
      ====================================================== */}

      <div className="absolute left-[2.5%] top-[18%] h-2 w-2 rounded-full bg-[#ef3340] shadow-[0_0_24px_rgba(239,51,64,0.9)]" />

      <div className="absolute right-[2.8%] top-[32%] h-1 w-1 rounded-full bg-white/70" />

      <div className="absolute bottom-[20%] left-[4%] h-1 w-1 rounded-full bg-white/50" />

      <div className="absolute bottom-[28%] right-[3%] h-[6px] w-[6px] rounded-full bg-[#ef3340]/80 shadow-[0_0_18px_rgba(239,51,64,0.7)]" />

      {/* =====================================================
          THIN CINEMATIC EDGE FRAME
      ====================================================== */}

      <div className="absolute inset-y-0 left-[1.2%] w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent" />

      <div className="absolute inset-y-0 right-[1.2%] w-px bg-gradient-to-b from-transparent via-[#ef3340]/15 to-transparent" />
      </motion.div>
    </>
  );
}