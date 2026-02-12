"use client";

import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { SiLinkedin, SiTelegram, SiWhatsapp, SiGmail } from "react-icons/si";
import { useState } from "react";

const SOCIALS = [
  { name: "LinkedIn", icon: SiLinkedin, href: "#" },
  { name: "Telegram", icon: SiTelegram, href: "#" },
  { name: "WhatsApp", icon: SiWhatsapp, href: "#" },
  { name: "Email", icon: SiGmail, href: "mailto:vikas@example.com" },
];

function MagneticLink({ social }: { social: typeof SOCIALS[0] }) {
  const ref = useMagnetic(0.3) as React.RefObject<HTMLAnchorElement>;
  
  return (
    <a
      ref={ref}
      href={social.href}
      className="group flex flex-col items-center gap-2 p-4"
    >
      <social.icon size={20} className="text-[#C2CABB]/40 group-hover:text-white transition-colors" />
      <span className="text-[8px] tracking-[0.4em] uppercase font-bold text-[#C2CABB]/20 group-hover:text-[#C2CABB]/60 transition-colors">
        {social.name}
      </span>
    </a>
  );
}

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('sent'), 2000);
  };

  return (
    <section id="contact" className="relative min-h-screen bg-[#10120F] px-[var(--gutter)] py-32 flex flex-col justify-between">
      <div className="w-full flex justify-between items-start mb-24">
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">[ N.008 ]</span>
        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter">Contact</h2>
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">( inquiry. )</span>
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center mb-32">
        {/* Left Side: Title */}
        <div className="lg:col-span-3 flex flex-col justify-center">
          <h3 className="text-[6vw] lg:text-[4.5vw] font-black leading-[0.85] tracking-tighter uppercase">
            Ready to <br />
            start <br />
            your <br />
            project?
          </h3>
          <p className="text-[10px] tracking-[0.3em] uppercase opacity-40 mt-10 leading-[2] max-w-[240px]">
            Currently accepting new inquiries and collaborations for the 2026 season.
          </p>
        </div>

        {/* Center: Form */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-2xl bg-[#151714] border border-white/5 p-10 md:p-20 shadow-[0_64px_128px_-32px_rgba(0,0,0,0.8)] relative group/form overflow-hidden">
            {/* Ambient light effect */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#C2CABB]/5 blur-[100px] rounded-full group-hover/form:bg-[#C2CABB]/10 transition-colors duration-1000" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[#C2CABB]/5 blur-[100px] rounded-full group-hover/form:bg-[#C2CABB]/10 transition-colors duration-1000" />
            
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-14 relative z-10">
              <div className="flex flex-col gap-4 group/input">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] tracking-[0.5em] uppercase font-black text-white/30 group-focus-within/input:text-[#C2CABB] transition-colors">01 / Identity</label>
                  <span className="text-[9px] tracking-[0.2em] uppercase font-bold opacity-0 group-focus-within/input:opacity-20 transition-opacity">Required</span>
                </div>
                <input 
                  type="text" 
                  required
                  className="bg-transparent border-b border-white/5 py-6 outline-none focus:border-[#C2CABB]/50 transition-all duration-700 text-white text-lg tracking-[0.05em] font-medium placeholder:text-white/5"
                  placeholder="NAME OR ORGANIZATION"
                />
              </div>

              <div className="flex flex-col gap-4 group/input">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] tracking-[0.5em] uppercase font-black text-white/30 group-focus-within/input:text-[#C2CABB] transition-colors">02 / Connection</label>
                  <span className="text-[9px] tracking-[0.2em] uppercase font-bold opacity-0 group-focus-within/input:opacity-20 transition-opacity">Valid Email</span>
                </div>
                <input 
                  type="email" 
                  required
                  className="bg-transparent border-b border-white/5 py-6 outline-none focus:border-[#C2CABB]/50 transition-all duration-700 text-white text-lg tracking-[0.05em] font-medium placeholder:text-white/5"
                  placeholder="EMAIL@DOMAIN.COM"
                />
              </div>

              <div className="flex flex-col gap-4 group/input">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] tracking-[0.5em] uppercase font-black text-white/30 group-focus-within/input:text-[#C2CABB] transition-colors">03 / Narrative</label>
                  <span className="text-[9px] tracking-[0.2em] uppercase font-bold opacity-0 group-focus-within/input:opacity-20 transition-opacity">The Vision</span>
                </div>
                <textarea 
                  required
                  rows={4}
                  className="bg-transparent border-b border-white/5 py-6 outline-none focus:border-[#C2CABB]/50 transition-all duration-700 text-white text-lg tracking-[0.05em] font-medium resize-none placeholder:text-white/5"
                  placeholder="DESCRIBE THE OBJECTIVE"
                />
              </div>
              
              <button 
                type="submit"
                disabled={formState !== 'idle'}
                className="group/btn relative w-full py-8 bg-white text-[#10120F] font-black text-[11px] tracking-[0.6em] uppercase overflow-hidden transition-all duration-500 hover:bg-[#C2CABB]"
              >
                <span className="relative z-10 flex items-center justify-center gap-4">
                  {formState === 'idle' ? 'Send Transmission' : formState === 'sending' ? 'Processing...' : 'Received'}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Socials */}
        <div className="lg:col-span-3 flex flex-col lg:items-end justify-center gap-16">
          <div className="flex flex-col lg:items-end gap-6">
            <span className="text-[10px] tracking-[0.6em] uppercase font-black opacity-10">Directory</span>
            <div className="flex lg:flex-col gap-8 lg:items-end">
              {SOCIALS.map((social) => (
                <MagneticLink key={social.name} social={social} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">© 2026 Edition</span>
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold">Vikas Yadav</span>
        </div>
        
        <div className="text-[10px] tracking-[0.5em] uppercase opacity-20 font-bold hidden lg:block">
          Crafting Digital Excellence
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">Based in India</span>
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold">Available Globally</span>
        </div>
      </div>
    </section>
  );
}
