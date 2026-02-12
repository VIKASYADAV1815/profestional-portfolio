"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useScramble } from "@/hooks/useScramble";

const ROLES = [
  "Full Stack Developer",
  "MERN Developer",
  "Professional Web Designer",
  "Frontend Developer"
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const creativeText = useScramble("Creative", 1000, 1500);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!textRef.current) return;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to(textRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#10120F] pt-20"
    >
      <div className="absolute top-10 left-[var(--gutter)] text-[10px] tracking-[0.4em] uppercase opacity-40 font-medium">
        [ 0.001 ]
      </div>
      <div className="absolute top-10 right-[var(--gutter)] text-[10px] tracking-[0.4em] uppercase opacity-40 font-medium">
        Fundamentals of Dev
      </div>

      <div ref={textRef} className="z-10 flex flex-col items-center w-full px-[var(--gutter)]">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          className="flex flex-col items-center w-full"
        >
          <div className="flex gap-4 mb-6">
            <span className="text-[12px] tracking-[0.5em] uppercase font-light opacity-60">Hi, I'm Vikas</span>
            <span className="text-[12px] tracking-[0.5em] uppercase font-light opacity-60">—</span>
            <div className="h-4 overflow-hidden relative min-w-[200px] flex justify-center">
              <motion.span 
                key={roleIndex}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                className="text-[12px] tracking-[0.5em] uppercase font-light text-[#C2CABB]"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </div>
          </div>
          
          <h1 className="text-[14vw] md:text-[12vw] font-black leading-[1.1] tracking-[0.02em] uppercase text-center flex flex-col gap-4">
            <span className="text-white drop-shadow-2xl">{creativeText}</span>
            <span className="italic font-serif font-light lowercase tracking-tight text-[#C2CABB]/80">
              Developer
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="mt-16 flex flex-col items-center"
        >
          <p className="max-w-xl text-center text-[12px] md:text-[14px] leading-relaxed uppercase tracking-[0.25em] opacity-40 font-medium">
            Building sleek, animated, and immersive experiences that transform simple websites into something extraordinary.
          </p>
          
          <div className="mt-16 flex flex-col items-center gap-6">
            <motion.div 
              animate={{ height: [40, 80, 40] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-[1px] bg-[#C2CABB]/30" 
            />
            <span className="text-[10px] tracking-[0.5em] uppercase opacity-30">Scroll to explore</span>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-[0.03] select-none">
        <div className="text-[45vw] font-black uppercase tracking-tighter">
          VIKAS
        </div>
      </div>
    </section>
  );
}
