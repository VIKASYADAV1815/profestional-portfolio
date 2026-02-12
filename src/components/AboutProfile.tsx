"use client";

import { motion } from "framer-motion";
import ProfileImage from "./ProfileImage";

export default function AboutProfile() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#10120F] px-[var(--gutter)] py-[var(--section-padding)] overflow-hidden">
      <div className="w-full flex justify-between items-start mb-20">
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">[ N.002 ]</span>
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">( identity. )</span>
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative group"
        >
          <ProfileImage 
            url="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
            className="w-full max-w-md mx-auto grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl"
          />
          <div className="absolute -bottom-10 -right-10 hidden md:block">
            <span className="text-[15vw] font-black opacity-[0.03] select-none pointer-events-none uppercase">
              Profile
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
            Architecting <br />
            Digital <br />
            <span className="italic font-serif font-light lowercase tracking-normal">Elegance</span>
          </h2>
          
          <p className="text-[11px] md:text-[13px] leading-relaxed uppercase tracking-[0.3em] opacity-40 max-w-sm">
            Based in India, I specialize in crafting high-end digital solutions that blend sophisticated design with rigorous engineering. My focus is on creating immersive interfaces that feel alive.
          </p>

          <div className="flex flex-col gap-4 mt-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[1px] bg-[#C2CABB]/20" />
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold">Vikas Yadav</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-[1px] bg-[#C2CABB]/20" />
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold">Creative Developer</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
