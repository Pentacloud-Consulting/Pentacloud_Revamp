"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SplashAnimation({
  onReveal,
  onComplete,
}: {
  onReveal?: () => void;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 30),   // Logo reveal
      setTimeout(() => setPhase(2), 280),  // Crisp typography reveal
      setTimeout(() => {
        onReveal?.();
        setPhase(3);                       // Smooth zoom & fade exit
      }, 1250),
      setTimeout(() => onComplete(), 1650),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onReveal, onComplete]);

  const brand = "PENTACLOUD".split("");

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={phase === 3 ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onComplete}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F8FAFC] overflow-hidden cursor-pointer will-change-[opacity,transform]"
    >
      {/* Ambient Light Ray */}
      <motion.div
        initial={{ opacity: 0, rotate: -20, scaleY: 0 }}
        animate={phase >= 1 ? { opacity: 0.55, rotate: -20, scaleY: 1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute w-[120vw] h-[200px] bg-gradient-to-b from-transparent via-white to-transparent pointer-events-none z-0 blur-3xl"
      />

      <div className="relative flex flex-col items-center z-10">
        {/* The Cloud Logo */}
        <div className="relative w-40 h-20 mb-7 flex items-center justify-center">
          {/* Core Glow */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={phase >= 1 ? { scale: 1, opacity: 0.22 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute w-[200px] h-[100px] bg-[#1A7FD4] rounded-full blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={
              phase === 3
                ? { opacity: 0, scale: 1.12, y: -12 }
                : phase >= 1
                ? { opacity: 1, scale: 1, y: 0 }
                : {}
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full z-10"
          >
            <Image
              src="/Logo/Penta Logo.png"
              alt="Pentacloud Logo"
              fill
              priority
              sizes="160px"
              className="object-contain"
            />
          </motion.div>
        </div>

        {/* Crisp Typography Reveal */}
        <div className="flex flex-col items-center">
          <div className="flex space-x-[0.1em] overflow-hidden" style={{ perspective: "1000px" }}>
            {brand.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: "75%", opacity: 0, rotateX: -65 }}
                animate={phase >= 2 ? { y: 0, opacity: 1, rotateX: 0 } : {}}
                transition={{
                  duration: 0.42,
                  delay: 0.028 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ fontFamily: "var(--font-nunito), sans-serif", transformOrigin: "bottom" }}
                className="text-4xl md:text-5xl font-black text-slate-900 tracking-[0.1em] md:tracking-[0.2em]"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={phase >= 2 ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
            className="w-16 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent mt-5 mb-4"
          />

          <motion.p
            initial={{ opacity: 0, y: 8, letterSpacing: "0.25em" }}
            animate={phase >= 2 ? { opacity: 1, y: 0, letterSpacing: "0.6em" } : {}}
            transition={{ duration: 0.45, delay: 0.32, ease: "easeOut" }}
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
            className="text-slate-500 text-[10px] md:text-xs font-bold uppercase"
          >
            Consulting
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
