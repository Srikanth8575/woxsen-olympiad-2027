"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function PrizePool() {
  return (
    <section
      id="prize-pool"
      className="relative overflow-hidden bg-black px-5 py-20 text-white md:px-10 md:py-32"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[8%] top-[30%] h-[420px] w-[420px] rounded-full bg-[#ef3340]/12 blur-[150px]" />

        <div className="absolute left-[8%] bottom-[10%] h-[260px] w-[260px] rounded-full bg-[#ef3340]/7 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.018] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:90px_90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* SECTION LABEL */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 flex items-center gap-4 md:mb-14"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ef3340]">
            02 / Prize Pool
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
            className="h-px w-20 origin-left bg-[#ef3340]"
          />
        </motion.div>

        {/* MAIN */}
        <div className="grid items-center gap-10 md:gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6">
          {/* LEFT CONTENT */}
          <div className="relative z-20">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-sm uppercase tracking-[0.3em] text-neutral-500"
            >
              The Ultimate Reward
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 text-[19vw] font-black leading-[0.82] tracking-[-0.075em] sm:text-[14vw] md:text-[11vw] md:leading-[0.78] md:tracking-[-0.085em] lg:text-[8.2vw]"
            >
              ₹1
              <br />
              <span className="text-[#ef3340]">CRORE</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.12,
              }}
              className="mt-7 max-w-[520px] border-t border-white/10 pt-5 md:mt-8 md:pt-6"
            >
              <p className="text-lg leading-8 text-neutral-300">
                Cash prizes, scholarships and premium gadgets for the brightest
                minds.
              </p>

              <p className="mt-4 text-sm leading-7 text-neutral-500">
                iPhone • iPad • MacBook Neo • MacBook Air
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.22,
              }}
              className="mt-8 text-[9px] uppercase tracking-[0.34em] text-neutral-600"
            >
              *Includes cash prizes, scholarships & gifts.
            </motion.p>
          </div>

          {/* MOBILE — CLEAN GADGET GRID */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-3 md:hidden"
          >
            {[
              { name: "MacBook Neo", image: "/prizes/macbook-neo.png" },
              { name: "MacBook Air", image: "/prizes/macbook-air.png" },
              { name: "iPad", image: "/prizes/ipad.png" },
              { name: "iPhone", image: "/prizes/iphone.png" },
            ].map((item) => (
              <div
                key={item.name}
                className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.025] p-3"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,rgba(239,51,64,0.13),transparent_55%)]" />

                <Image
                  src={item.image}
                  alt={item.name}
                  width={520}
                  height={400}
                  className="relative z-10 h-auto max-h-[130px] w-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]"
                />

                <span className="absolute bottom-3 left-3 z-20 text-[8px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                  {item.name}
                </span>
              </div>
            ))}
          </motion.div>

          {/* RIGHT — GADGET COMPOSITION */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto hidden h-[650px] w-full max-w-[820px] md:block lg:h-[700px]"
          >
            {/* DIAGONAL LIGHT LINE */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute left-[12%] top-[50%] h-px w-[78%] origin-left -rotate-[12deg] bg-gradient-to-r from-transparent via-[#ef3340]/35 to-transparent"
            />

            {/* RED CENTER GLOW */}
            <motion.div
              animate={{
                opacity: [0.18, 0.35, 0.18],
                scale: [0.95, 1.06, 0.95],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute left-[51%] top-[48%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ef3340]/16 blur-[85px]"
            />

            {/* =================================================
                MACBOOK NEO
            ================================================== */}
            <motion.div
              initial={{
                opacity: 0,
                x: -50,
                y: 50,
                rotate: -10,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: -6,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ zIndex: 100 }}
              className="absolute bottom-[14%] left-[2%] z-10 w-[230px] sm:w-[280px] md:left-[6%] md:w-[340px]"
            >
              {/* FLOATING */}
              <motion.div
                animate={{
                  y: [0, -12, 0, 8, 0],
                  x: [0, 4, 0, -3, 0],
                  rotate: [-6, -4.5, -5.5, -6.5, -6],
                }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* POPUP */}
                <motion.div
                  whileHover={{
                    scale: 1.18,
                    y: -16,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 18,
                  }}
                  className="cursor-pointer"
                >
                  <Image
                    src="/prizes/macbook-neo.png"
                    alt="MacBook Neo"
                    width={1200}
                    height={900}
                    className="h-auto w-full object-contain transition-all duration-300 drop-shadow-[0_32px_50px_rgba(0,0,0,0.65)] hover:brightness-110 hover:drop-shadow-[0_48px_85px_rgba(239,51,64,0.34)]"
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* =================================================
                MACBOOK AIR
            ================================================== */}
            <motion.div
              initial={{
                opacity: 0,
                x: 60,
                y: 35,
                rotate: 10,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 6,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ zIndex: 100 }}
              className="absolute right-[2%] top-[19%] z-10 w-[225px] sm:w-[275px] md:right-[5%] md:w-[335px]"
            >
              {/* FLOATING */}
              <motion.div
                animate={{
                  y: [0, 10, 0, -8, 0],
                  x: [0, -4, 0, 3, 0],
                  rotate: [6, 4.5, 5.5, 6.5, 6],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* POPUP */}
                <motion.div
                  whileHover={{
                    scale: 1.18,
                    y: -16,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 18,
                  }}
                  className="cursor-pointer"
                >
                  <Image
                    src="/prizes/macbook-air.png"
                    alt="MacBook Air"
                    width={1200}
                    height={900}
                    className="h-auto w-full object-contain transition-all duration-300 drop-shadow-[0_32px_50px_rgba(0,0,0,0.65)] hover:brightness-110 hover:drop-shadow-[0_48px_85px_rgba(239,51,64,0.34)]"
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* =================================================
                IPAD
            ================================================== */}
            <motion.div
              initial={{
                opacity: 0,
                y: 60,
                rotate: 7,
                scale: 0.88,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: 4,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.27,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ zIndex: 110 }}
              className="absolute left-[41%] top-[8%] z-20 w-[145px] sm:w-[175px] md:w-[205px]"
            >
              {/* FLOATING */}
              <motion.div
                animate={{
                  y: [0, -14, 0, 10, 0],
                  x: [0, 3, 0, -2, 0],
                  rotate: [4, 5.5, 4.5, 3.5, 4],
                }}
                transition={{
                  duration: 5.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* POPUP */}
                <motion.div
                  whileHover={{
                    scale: 1.22,
                    y: -18,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 17,
                  }}
                  className="cursor-pointer"
                >
                  <Image
                    src="/prizes/ipad.png"
                    alt="iPad"
                    width={1000}
                    height={1000}
                    className="h-auto w-full object-contain transition-all duration-300 drop-shadow-[0_28px_45px_rgba(0,0,0,0.62)] hover:brightness-110 hover:drop-shadow-[0_48px_85px_rgba(239,51,64,0.38)]"
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* =================================================
                IPHONE
            ================================================== */}
            <motion.div
              initial={{
                opacity: 0,
                y: 70,
                rotate: -10,
                scale: 0.86,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: -6,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.95,
                delay: 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ zIndex: 120 }}
              className="absolute left-[48%] top-[34%] z-30 w-[88px] sm:w-[100px] md:w-[118px]"
            >
              {/* FLOATING */}
              <motion.div
                animate={{
                  y: [0, -16, 0, 12, 0],
                  x: [0, -3, 0, 2, 0],
                  rotate: [-6, -4, -5, -7, -6],
                }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* POPUP */}
                <motion.div
                  whileHover={{
                    scale: 1.3,
                    y: -20,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 270,
                    damping: 17,
                  }}
                  className="cursor-pointer"
                >
                  <Image
                    src="/prizes/iphone.png"
                    alt="iPhone"
                    width={700}
                    height={1200}
                    className="h-auto w-full object-contain transition-all duration-300 drop-shadow-[0_35px_55px_rgba(0,0,0,0.7)] hover:brightness-110 hover:drop-shadow-[0_50px_90px_rgba(239,51,64,0.45)]"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-7 md:mt-12 md:flex-row md:items-end md:justify-between md:pt-8"
        >
          <p className="max-w-[760px] text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-4xl">
            Not just a prize pool.
            <span className="text-[#ef3340]"> A reason to go all in.</span>
          </p>

          <p className="text-[9px] uppercase tracking-[0.35em] text-neutral-600">
            Woxsen National Olympiad 2027
          </p>
        </motion.div>
      </div>
    </section>
  );
}