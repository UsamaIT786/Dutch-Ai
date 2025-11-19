"use client";

import { motion } from "framer-motion";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MicButtonProps {
  isListening: boolean;
  onToggle: () => void;
}

export function MicButton({ isListening, onToggle }: MicButtonProps) {
  return (
    <div className="relative flex items-center justify-center">
      {isListening && (
        <motion.div
          className="absolute h-24 w-24 rounded-full bg-primary/20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
      <Button
        onClick={onToggle}
        size="icon"
        className="relative h-20 w-20 rounded-full shadow-lg"
      >
        {isListening ? (
          <Mic className="h-10 w-10" />
        ) : (
          <MicOff className="h-10 w-10" />
        )}
      </Button>
    </div>
  );
}
