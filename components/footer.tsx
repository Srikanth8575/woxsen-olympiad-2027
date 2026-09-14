"use client";

import { motion } from "framer-motion";

const contacts = [
  {
    role: "Chief Mentor",
    name: "Bernard Bhutia",
    designation:
      "Head, Centre of Talent Development & Woxsen Study Abroad Cell",
    phone: "+91 81797 28388",
    phoneLink: "tel:+918179728388",
    email: "bernard.bhutia@woxsen.edu.in",
    emailLink: "mailto:bernard.bhutia@woxsen.edu.in",
  },
  {
    role: "Event Manager & Convenor",
    name: "Avinash",
    designation: "Senior Manager - Aptitude",
    phone: "+91 91824 72732",
    phoneLink: "tel:+919182472732",
    email: "avinash.yb@woxsen.edu.in",
    emailLink: "mailto:avinash.yb@woxsen.edu.in",
  },
  {
    role: "Event Manager",
    name: "Mervyn Michael",
    designation: "Senior Manager",
    phone: "+91 99715 56504",
    phoneLink: "tel:+919971556504",
    email: "mervyn.michael@woxsen.edu.in",
    emailLink: "mailto:mervyn.michael@woxsen.edu.in",
  },
  {
    role: "Event Manager & Coordinator",
    name: "Syed Hassan Abdullah",
    designation: "Senior Manager",
    phone: "+91 95027 79301",
    phoneLink: "tel:+919502779301",
    email: "syedhassan.abdullah@woxsen.edu.in",
    emailLink: "mailto:syedhassan.abdullah@woxsen.edu.in",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#050505] px-5 pb-7 pt-20 text-white md:px-10 md:pb-8 md:pt-36"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* RED GLOW */}
        <div className="absolute -bottom-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#ef3340]/[0.04] blur-[180px]" />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.012] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:100px_100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* =====================================================
            SECTION LABEL
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex items-center gap-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#ef3340]">
            08 / Contact
          </span>

          <div className="h-px w-24 bg-[#ef3340]" />
        </motion.div>

        {/* =====================================================
            MAIN HEADING
        ====================================================== */}

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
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
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
              Need More Information?
            </p>

            <h2 className="mt-5 text-[14vw] font-black leading-[0.86] tracking-[-0.075em] sm:text-[10vw] md:text-[7.5vw] lg:text-[5.8vw]">
              LET&apos;S
              <br />

              <span className="text-[#ef3340]">
                TALK.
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
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
            className="max-w-[590px] pb-2"
          >
            <p className="text-base leading-8 text-neutral-400 md:text-lg">
              For registrations, event information, partnerships or general
              queries, connect with the Olympiad team.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[5px] w-[5px] rounded-full bg-[#ef3340]" />

                <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-600">
                  27–28 January 2027
                </span>
              </div>

              <div className="hidden h-4 w-px bg-white/10 sm:block" />

              <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-600">
                Woxsen University • Hyderabad
              </span>
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            CONTACT CARDS
        ====================================================== */}

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {contacts.map((contact, index) => (
            <motion.article
              key={contact.name}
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
              }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -8,
              }}
              className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6 md:min-h-[440px] md:rounded-[28px] md:p-8"
            >
              {/* LARGE NUMBER */}

              <span className="absolute right-5 top-4 text-[52px] font-black leading-none tracking-[-0.06em] text-white/[0.025]">
                0{index + 1}
              </span>

              {/* TOP ROLE */}

              <div className="relative z-10">
                <span className="text-[9px] font-semibold uppercase leading-5 tracking-[0.25em] text-[#ef3340]">
                  {contact.role}
                </span>
              </div>

              {/* NAME */}

              <div className="relative z-10 mt-8">
                <h3 className="text-[26px] font-black leading-[1.05] tracking-[-0.045em] md:text-[28px]">
                  {contact.name}
                </h3>

                {/* DESIGNATION */}

                <p className="mt-4 min-h-[70px] text-[13px] leading-6 text-neutral-500">
                  {contact.designation}
                </p>
              </div>

              {/* RED DIVIDER */}

              <div className="relative z-10 mt-6">
                <div className="h-[2px] w-10 bg-[#ef3340] transition-all duration-500 group-hover:w-20" />
              </div>

              {/* CONTACT DETAILS */}

              <div className="relative z-10 mt-auto pt-8">
                {/* PHONE */}

                <a
                  href={contact.phoneLink}
                  className="group/link flex items-center justify-between gap-4 border-b border-white/[0.07] pb-5"
                >
                  <div>
                    <span className="block text-[8px] uppercase tracking-[0.3em] text-neutral-700">
                      Phone
                    </span>

                    <span className="mt-2 block text-sm font-medium text-neutral-300 transition-colors duration-300 group-hover/link:text-white">
                      {contact.phone}
                    </span>
                  </div>

                  <span className="text-sm text-[#ef3340] transition-transform duration-300 group-hover/link:translate-x-1">
                    ↗
                  </span>
                </a>

                {/* EMAIL */}

                <a
                  href={contact.emailLink}
                  className="group/link mt-5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <span className="block text-[8px] uppercase tracking-[0.3em] text-neutral-700">
                      Email
                    </span>

                    <span className="mt-2 block break-all text-[12px] font-medium leading-5 text-neutral-300 transition-colors duration-300 group-hover/link:text-white">
                      {contact.email}
                    </span>
                  </div>

                  <span className="shrink-0 text-sm text-[#ef3340] transition-transform duration-300 group-hover/link:translate-x-1">
                    ↗
                  </span>
                </a>
              </div>

              {/* BACKGROUND GLOW */}

              <div className="pointer-events-none absolute -bottom-24 -right-24 h-[220px] w-[220px] rounded-full bg-[#ef3340]/0 blur-[80px] transition-all duration-500 group-hover:bg-[#ef3340]/10" />

              {/* BOTTOM HOVER LINE */}

              <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#ef3340] via-[#ef3340]/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </motion.article>
          ))}
        </div>

        {/* =====================================================
            FOOTER MESSAGE
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="mt-14 border-y border-white/[0.07] py-9 md:mt-20 md:py-12"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#ef3340]">
                Woxsen National Olympiad 2027
              </span>

              <p className="mt-3 text-xl font-semibold tracking-[-0.03em] text-neutral-300 md:text-2xl">
                Challenge. Compete. Conquer.
              </p>
            </div>

            {/* BACK TO TOP */}

            <button
              onClick={scrollToTop}
              className="group flex w-fit items-center gap-4"
              aria-label="Back to top"
            >
              <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-neutral-500 transition-colors duration-300 group-hover:text-white">
                Back To Top
              </span>

              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-sm text-[#ef3340] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#ef3340]/40 group-hover:bg-[#ef3340]/5">
                ↑
              </span>
            </button>
          </div>
        </motion.div>

        {/* =====================================================
            FINAL BOTTOM FOOTER
        ====================================================== */}

        <div className="flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[8px] uppercase tracking-[0.28em] text-neutral-700">
            © 2027 Woxsen University. All Rights Reserved.
          </p>

          <div className="flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-[#ef3340]" />

            <span className="text-[8px] uppercase tracking-[0.28em] text-neutral-700">
              Hyderabad • India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}