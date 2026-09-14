"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date(
      "2027-01-27T00:00:00+05:30"
    ).getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });

        return;
      }

      setTimeLeft({
        days: Math.floor(
          difference / (1000 * 60 * 60 * 24)
        ),

        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),

        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),

        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    {
      label: "Days",
      value: timeLeft.days,
    },
    {
      label: "Hours",
      value: timeLeft.hours,
    },
    {
      label: "Minutes",
      value: timeLeft.minutes,
    },
    {
      label: "Seconds",
      value: timeLeft.seconds,
    },
  ];

  return (
    <div
      className="
        mx-auto
        grid
        w-full
        max-w-[360px]
        grid-cols-4
        items-start
        justify-items-center
        text-center

        md:max-w-[720px]
        md:gap-x-12
      "
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="
            flex
            w-full
            min-w-0
            flex-col
            items-center
            justify-start
            text-center
          "
        >
          {/* NUMBER */}
          <div
            className="
              w-full
              text-center
              text-3xl
              font-black
              leading-none
              tracking-[-0.04em]
              tabular-nums

              sm:text-4xl

              md:text-6xl
            "
          >
            {String(item.value).padStart(2, "0")}
          </div>

          {/* LABEL */}
          <div
            className="
              mt-2
              w-full
              text-center
              text-[8px]
              font-bold
              uppercase
              tracking-[0.12em]
              text-white/55

              sm:text-[9px]
              sm:tracking-[0.16em]

              md:mt-3
              md:text-[11px]
              md:tracking-[0.2em]
            "
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}