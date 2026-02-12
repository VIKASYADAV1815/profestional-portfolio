"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ProfileImage from "./ProfileImage";

export default function StickyAbout() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Text opacities for sequential reveal
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [0, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.4, 0.5], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.65, 0.75], [0, 1, 0]);
  const opacity4 = useTransform(scrollYProgress, [0.75, 0.9, 1], [0, 1, 0]);

  const y1 = useTransform(scrollYProgress, [0, 0.15], [20, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.4], [20, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.65], [20, 0]);
  const y4 = useTransform(scrollYProgress, [0.75, 0.9], [20, 0]);

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-[#10120F]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Section Header */}
        <div className="absolute top-10 left-[var(--gutter)] right-[var(--gutter)] flex justify-between items-start z-20">
          <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">[ 0.003 ]</span>
          <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">( about. )</span>
        </div>

        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-center px-[var(--gutter)]">
          {/* Left Content */}
          <div className="relative h-[50vh] hidden lg:flex flex-col justify-center">
            <motion.div 
              style={{ opacity: opacity1, x: useTransform(scrollYProgress, [0, 0.15], [-50, 0]), y: y1 }} 
              className="absolute inset-0 flex flex-col justify-center"
            >
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#C2CABB] mb-4">01. Identity</h3>
              <p className="text-sm md:text-xl font-medium leading-relaxed uppercase tracking-[0.2em] text-white">
                I am a dedicated developer focused on creating clean, efficient, and user-centric digital solutions.
              </p>
            </motion.div>

            <motion.div 
              style={{ opacity: opacity3, x: useTransform(scrollYProgress, [0.5, 0.65], [-50, 0]), y: y3 }} 
              className="absolute inset-0 flex flex-col justify-center"
            >
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#C2CABB] mb-4">03. Impact</h3>
              <p className="text-sm md:text-xl font-medium leading-relaxed uppercase tracking-[0.2em] text-white">
                Continuous learning is my core philosophy, enabling me to build future-ready web architectures.
              </p>
            </motion.div>
          </div>

          {/* Center: Image */}
          <div className="flex justify-center z-10">
            <motion.div 
              style={{ 
                scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.2, 0.9]),
                rotate: useTransform(scrollYProgress, [0, 1], [-3, 3])
              }}
              className="relative w-full max-w-[450px] aspect-[3/4] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] bg-white/5 border border-white/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
                alt="Vikas"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="relative h-[50vh] flex flex-col justify-center text-right">
            <motion.div 
              style={{ opacity: opacity2, x: useTransform(scrollYProgress, [0.25, 0.4], [50, 0]), y: y2 }} 
              className="absolute inset-0 flex flex-col justify-center items-end"
            >
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#C2CABB] mb-4">02. Vision</h3>
              <p className="text-sm md:text-xl font-medium leading-relaxed uppercase tracking-[0.2em] text-white">
                My mission is to bridge the gap between design and technology, ensuring every project is stunning.
              </p>
            </motion.div>

            <motion.div 
              style={{ opacity: opacity4, x: useTransform(scrollYProgress, [0.75, 0.9], [50, 0]), y: y4 }} 
              className="absolute inset-0 flex flex-col justify-center items-end"
            >
              <h3 className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#C2CABB] mb-4">04. Growth</h3>
              <p className="text-sm md:text-xl font-medium leading-relaxed uppercase tracking-[0.2em] text-white">
                Pushing boundaries of what's possible in the modern web ecosystem.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
