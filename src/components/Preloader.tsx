"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion, AnimatePresence } from "framer-motion";

const WELCOME_MESSAGES = [
  "Hello",      // English
  "Namaste",    // Hindi
  "Bonjour",    // French
  "Ciao",       // Italian
  "Hola",       // Spanish
  "Olá",        // Portuguese
  "Guten Tag",  // German
  "Konnichiwa", // Japanese
  "Anyoung",    // Korean
  "Welcome"     // Final
];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: "power4.inOut",
          onComplete
        });
      }
    });

    // Counter logic
    const counter = { value: 0 };
    gsap.to(counter, {
      value: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(counter.value))
    });

    // Fast message switching
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev < WELCOME_MESSAGES.length - 1) return prev + 1;
        clearInterval(interval);
        setTimeout(() => setShowName(true), 200);
        return prev;
      });
    }, 180);

    tl.to({}, { duration: 3.5 });

    return () => {
      clearInterval(interval);
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#10120F] text-white"
    >
      <div className="flex flex-col items-center w-full max-w-4xl px-10">
        <div className="h-24 overflow-hidden relative flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            {!showName ? (
              <motion.div
                key={`msg-${index}`}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.2, ease: "circOut" }}
                className="text-4xl md:text-6xl font-bold tracking-tight text-[#C2CABB]"
              >
                {WELCOME_MESSAGES[index]}
              </motion.div>
            ) : (
              <motion.div
                key="name"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <span className="text-5xl md:text-7xl font-black tracking-tighter uppercase">Vikas Yadav</span>
                <span className="text-[10px] tracking-[0.8em] uppercase opacity-40 mt-2">Portfolio © 2026</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="flex flex-col items-center gap-4 w-full max-w-xs">
          <div className="text-sm font-bold tracking-[0.4em] uppercase opacity-20 tabular-nums">
            {progress}%
          </div>
          <div className="w-full h-[1px] bg-white/5 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-[#C2CABB]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
