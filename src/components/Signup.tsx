"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowRight, Check } from "lucide-react";

const inputVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Signup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
      }}
      className="flex flex-col items-center gap-6 py-16 px-6"
    >
      <motion.div variants={inputVariants} className="flex items-center gap-2 text-muted">
        <Mail size={16} />
        <span className="text-sm uppercase tracking-[0.2em]">Get Early Access</span>
      </motion.div>

      <motion.p
        variants={inputVariants}
        className="text-center text-muted text-sm max-w-md"
      >
        Be the first to know when we launch. No spam, just the signal.
      </motion.p>

      <motion.div variants={inputVariants} className="w-full max-w-md">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="flex gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                required
                className="flex-1 px-5 py-3 rounded-xl glass text-foreground placeholder:text-muted/50 outline-none focus:border-primary/30 transition-all text-sm"
              />
              <motion.button
                type="submit"
                disabled={loading || !email}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-medium text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    Join <ArrowRight size={16} />
                  </>
                )}
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl glass"
            >
              <Check size={18} className="text-primary" />
              <span className="text-sm text-foreground/80">
                You&apos;re on the list. We&apos;ll be in touch. ✨
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}