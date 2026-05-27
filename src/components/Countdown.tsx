"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(target: Date): TimeLeft {
  const difference = target.getTime() - Date.now();
  if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Countdown() {
  // 30 days from now
  const [target] = useState(() => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(target));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(target));
    }, 1000);
    return () => clearInterval(timer);
  }, [target]);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
      }}
      className="flex flex-col items-center gap-8 py-16 px-6"
    >
      <motion.p variants={itemVariants} className="text-sm uppercase tracking-[0.3em] text-muted">
        Launching In
      </motion.p>

      <div className="flex gap-4 md:gap-6">
        {units.map(({ label, value }) => (
          <motion.div
            key={label}
            variants={itemVariants}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center glass rounded-2xl">
              <span className="text-3xl md:text-4xl font-bold text-foreground tabular-nums">
                {String(value).padStart(2, "0")}
              </span>
            </div>
            <span className="mt-2 text-xs uppercase tracking-wider text-muted">
              {label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}