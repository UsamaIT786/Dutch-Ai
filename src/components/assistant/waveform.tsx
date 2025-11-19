"use client";

import { motion } from "framer-motion";

const variants = {
  initial: {
    scaleY: 0.2,
    opacity: 0,
  },
  animate: {
    scaleY: 1,
    opacity: 1,
    transition: {
      repeat: Infinity,
      repeatType: "mirror",
      duration: 0.5,
      ease: "circOut",
    },
  },
};

export function Waveform() {
  return (
    <div className="flex w-full items-end justify-center gap-1 h-10">
      <motion.div
        variants={variants}
        animate="animate"
        initial="initial"
        className="h-full w-2 bg-primary/80"
        transition={{ ...variants.animate.transition, delay: 0.1 }}
      />
      <motion.div
        variants={variants}
        animate="animate"
        initial="initial"
        className="h-full w-2 bg-primary/70"
        transition={{ ...variants.animate.transition, delay: 0.2 }}
      />
      <motion.div
        variants={variants}
        animate="animate"
        initial="initial"
        className="h-full w-2 bg-primary/60"
        transition={{ ...variants.animate.transition, delay: 0.3 }}
      />
      <motion.div
        variants={variants}
        animate="animate"
        initial="initial"
        className="h-full w-2 bg-primary/50"
        transition={{ ...variants.animate.transition, delay: 0.4 }}
      />
      <motion.div
        variants={variants}
        animate="animate"
        initial="initial"
        className="h-full w-2 bg-primary/40"
        transition={{ ...variants.animate.transition, delay: 0.5 }}
      />
    </div>
  );
}
