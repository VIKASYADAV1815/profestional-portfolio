"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";

const NAV_ITEMS = [
  { name: "About", href: "#philosophy" },
  { name: "Awards", href: "#" },
  { name: "Work", href: "#work" },
  { name: "Expertise", href: "#stack" },
  { name: "Contact", href: "#contact" },
];

function NavLink({ item }: { item: typeof NAV_ITEMS[0] }) {
  const ref = useMagnetic(0.2) as React.RefObject<HTMLAnchorElement>;
  
  return (
    <a
      ref={ref}
      href={item.href}
      className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#C2CABB]/50 hover:text-[#C2CABB] transition-colors py-2 px-4"
    >
      {item.name}
    </a>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.5 }}
      className={`fixed top-0 left-0 w-full z-[999] transition-all duration-700 px-6 md:px-12 ${
        isScrolled 
          ? "py-6 bg-[#10120F]/80 backdrop-blur-2xl border-b border-white/5" 
          : "py-10 bg-transparent"
      }`}
    >
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
        {/* Left: Branding */}
        <div className="flex flex-col gap-0.5 group cursor-pointer">
          <motion.div className="flex items-center gap-3">
            <span className="text-[14px] tracking-[0.6em] font-black uppercase text-white">Vikas</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#C2CABB] group-hover:scale-150 transition-transform duration-300" />
            <span className="text-[14px] tracking-[0.6em] font-black uppercase text-white">Yadav</span>
          </motion.div>
          <span className="text-[9px] tracking-[0.8em] uppercase text-[#C2CABB]/30 font-bold group-hover:text-[#C2CABB]/60 transition-colors">
            Full-Stack Developer
          </span>
        </div>

        {/* Center: Navigation */}
        <div className="hidden lg:flex items-center gap-2 bg-white/[0.01] backdrop-blur-md rounded-full px-6 py-1.5 transition-all hover:bg-white/[0.03]">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.name} item={item} />
          ))}
        </div>

        {/* Right: Info */}
        <div className="flex items-center gap-12">
          <div className="hidden xl:flex flex-col items-end gap-0.5">
            <span className="text-[9px] tracking-[0.4em] uppercase font-bold text-white/90">Edition 2026</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] tracking-[0.4em] uppercase font-bold text-green-500/80">Open for Inquiries</span>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-0.5">
            <span className="text-[11px] tracking-[0.4em] uppercase font-black text-white">Global</span>
            <span className="text-[8px] tracking-[0.3em] uppercase font-bold opacity-30">Reach</span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
