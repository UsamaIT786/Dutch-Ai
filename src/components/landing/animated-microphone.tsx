"use client";

import { motion } from "framer-motion";

export function AnimatedMicrophone() {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-full h-full rounded-full border border-primary/20"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            delay: i * 1,
          }}
        />
      ))}
      <div className="relative w-32 h-48 bg-card rounded-2xl shadow-2xl overflow-hidden flex flex-col items-center p-4 border">
        <div className="w-full h-1/2 bg-gradient-to-b from-muted to-transparent rounded-t-lg">
          <div className="w-16 h-16 mx-auto mt-4 rounded-full bg-primary/10 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-primary/20" />
          </div>
        </div>
        <div className="w-10 h-2 bg-foreground/20 rounded-full mt-2"></div>
        <div className="w-2 h-10 bg-foreground/50 rounded-full mt-2"></div>
      </div>
    </div>
  );
}
