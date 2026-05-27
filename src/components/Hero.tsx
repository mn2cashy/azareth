"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-surface/50 backdrop-blur"
      >
        <Sparkles size={14} className="text-primary" />
        <span className="text-xs uppercase tracking-[0.2em] text-muted">
          Coming Soon
        </span>
      </motion.div>

      {/* Main heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter gradient-text mb-6"
      >
        AZARETH
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
        className="max-w-lg text-lg md:text-xl text-muted leading-relaxed"
      >
        Something extraordinary is on the horizon.
        <br />
        <span className="text-foreground/70">We&apos;re building in silence. You&apos;ll hear us soon.</span>
      </motion.p>

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        className="mt-10 w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent origin-center"
      />
    </section>
  );
}