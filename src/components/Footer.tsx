"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-8 px-6 text-center border-t border-border"
    >
      <p className="text-xs text-muted/50">
        &copy; {new Date().getFullYear()} Azareth. All rights reserved.
      </p>
    </motion.footer>
  );
}