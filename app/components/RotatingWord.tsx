"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const words = ["systems", "experiences", "ideas"];

export function RotatingWord() {
  const [index, setIndex] = useState(0);
  return (
    <button
      className="hero-word"
      type="button"
      onClick={() => setIndex((current) => (current + 1) % words.length)}
      aria-label={`Change word. Current word: ${words[index]}`}
      title="Click to change the word"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.em
          key={words[index]}
          className="font-display font-medium tracking-[-3px] md:tracking-[-4px]"
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          {words[index]}
        </motion.em>
      </AnimatePresence>
      <span className="word-spark" aria-hidden="true">✳</span>
    </button>
  );
}
