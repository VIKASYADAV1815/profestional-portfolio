"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, 
  SiExpress, SiPostgresql, SiMongodb, SiTailwindcss,
  SiThreedotjs, SiFramer, SiGreensock, SiDocker,
  SiAmazonwebservices, SiGraphql, SiRedis
} from "react-icons/si";

const STACK = [
  { 
    name: "Frontend", 
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Three.js", icon: SiThreedotjs },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "GSAP", icon: SiGreensock }
    ] 
  },
  { 
    name: "Backend", 
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
      { name: "GraphQL", icon: SiGraphql }
    ] 
  },
  { 
    name: "Engineering", 
    items: [
      { name: "Docker", icon: SiDocker },
      { name: "AWS", icon: SiAmazonwebservices },
      { name: "Framer", icon: SiFramer }
    ] 
  },
];

export default function Stack() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.from(".stack-title span", {
        y: 100,
        stagger: 0.02,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".stack-title",
          start: "top 80%",
        }
      });

      // Grid items reveal
      gsap.from(".stack-category", {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".stack-grid",
          start: "top 75%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stack" ref={sectionRef} className="relative py-32 bg-[#10120F] px-[var(--gutter)] overflow-hidden">
      <div className="w-full flex justify-between items-start mb-24">
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">[ N.007 ]</span>
        <div className="stack-title overflow-hidden">
          <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter flex flex-wrap">
            {"Tech Stack".split("").map((char, i) => (
              <span key={i} className="inline-block">{char === " " ? "\u00A0" : char}</span>
            ))}
          </h2>
        </div>
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">( tools. )</span>
      </div>

      <div className="stack-grid grid grid-cols-1 lg:grid-cols-3 gap-0 border border-white/10">
        {STACK.map((category) => (
          <div 
            key={category.name}
            className="stack-category group relative p-12 md:p-16 border-r last:border-r-0 border-b lg:border-b-0 border-white/10 bg-transparent hover:bg-white/[0.02] transition-all duration-700"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#C2CABB] group-hover:w-full transition-all duration-700 ease-in-out" />
            
            <div className="flex items-center gap-4 mb-16">
              <div className="w-2 h-2 bg-[#C2CABB] group-hover:rotate-45 transition-transform duration-500" />
              <span className="text-[11px] tracking-[0.4em] uppercase font-black text-[#C2CABB] opacity-40 group-hover:opacity-100 transition-opacity">
                {category.name}
              </span>
            </div>

            <div className="flex flex-col gap-10">
              {category.items.map((tool) => (
                <motion.div 
                  key={tool.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center justify-between group/item"
                >
                  <div className="flex items-center gap-6">
                    <tool.icon className="text-3xl md:text-4xl text-white/30 group-hover/item:text-[#C2CABB] transition-colors duration-500" />
                    <span className="text-base md:text-xl font-black tracking-[0.1em] uppercase text-white/50 group-hover/item:text-white transition-colors">
                      {tool.name}
                    </span>
                  </div>
                  <div className="w-12 h-[2px] bg-white/10 group-hover/item:bg-[#C2CABB] group-hover/item:w-24 transition-all duration-500" />
                </motion.div>
              ))}
            </div>

            {/* Corner numbers */}
            <span className="absolute bottom-8 right-8 text-[40px] font-black text-white/[0.02] group-hover:text-white/[0.05] transition-colors pointer-events-none uppercase">
              {category.name.substring(0, 2)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
