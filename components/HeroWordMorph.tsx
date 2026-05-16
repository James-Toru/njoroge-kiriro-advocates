"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const WORDS = ["trademarks", "patents", "copyright", "your brand"] as const;
const LONGEST = "your brand";

export function HeroWordMorph() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block align-baseline">
      <span aria-hidden className="invisible italic whitespace-nowrap">
        {LONGEST}
      </span>
      <span className="absolute left-0 top-0 right-0 bottom-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={WORDS[i]}
            initial={{ opacity: 0, y: "0.45em", filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: "-0.35em", filter: "blur(6px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-0 italic text-jade-light whitespace-nowrap"
          >
            {WORDS[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.span
        aria-hidden
        className="absolute left-0 right-0 -bottom-1 h-px bg-jade/60"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
    </span>
  );
}
