"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProfileImage from "./ProfileImage";

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const lines = textRef.current?.querySelectorAll(".reveal-text");
      if (lines) {
        gsap.from(lines, {
          y: 100,
          opacity: 0,
          rotateX: -45,
          stagger: 0.1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="philosophy"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#10120F] px-[var(--gutter)] py-[var(--section-padding)] overflow-hidden"
    >
      <div className="container mx-auto">
        <div className="w-full flex justify-between items-start mb-20">
          <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">[ N.004 ]</span>
          <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">( philosophy. )</span>
        </div>

        <div ref={textRef} className="max-w-full w-full grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center">
          <div className="flex flex-col relative group">
            <div className="overflow-hidden mb-4">
              <h3 className="reveal-text text-4xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase">
                Minimalism is not
              </h3>
            </div>
            <div className="overflow-hidden mb-4">
              <h3 className="reveal-text text-4xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase italic font-serif font-light lowercase">
                emptiness,
              </h3>
            </div>
            <div className="overflow-hidden mb-12">
              <h3 className="reveal-text text-4xl md:text-8xl font-black leading-[0.9] tracking-tighter uppercase">
                it's essence.
              </h3>
            </div>

            <div className="absolute inset-0 bg-[#C2CABB] text-[#10120F] p-8 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none text-center">
              <p className="text-sm md:text-xl font-bold uppercase tracking-[0.2em] leading-relaxed">
                "Simplicity is the ultimate sophistication."
              </p>
              <span className="mt-4 text-[10px] tracking-[0.5em] uppercase opacity-60">— Leonardo da Vinci</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 border-t border-[#C2CABB]/10 pt-12">
              <p className="text-[12px] leading-relaxed uppercase tracking-widest opacity-40">
                In code and in life, I strive to keep only what matters and remove the rest. What stays is stronger, clearer, and more meaningful.
              </p>
              <p className="text-[12px] leading-relaxed uppercase tracking-widest opacity-40">
                My focus is on building sleek, animated, and immersive experiences that transform simple websites into something extraordinary.
              </p>
            </div>
          </div>

          <div className="relative aspect-[3/4] w-full max-w-md mx-auto mt-20 lg:mt-0 shadow-2xl">
            <ProfileImage url="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10120F]/40 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
