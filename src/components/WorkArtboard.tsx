"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const PROJECTS = [
  {
    title: "NEURAL NETWORK",
    category: "Development",
    number: "001",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2000&auto=format&fit=crop",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    title: "QUANTUM TRADING",
    category: "Architecture",
    number: "002",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2000&auto=format&fit=crop",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    title: "CLOUD ENGINE",
    category: "Engineering",
    number: "003",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
    github: "https://github.com",
    live: "https://example.com"
  },
  {
    title: "DATA CANVAS",
    category: "Creative",
    number: "004",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop",
    github: "https://github.com",
    live: "https://example.com"
  },
];

export default function WorkArtboard() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const pin = gsap.to(sectionRef.current, {
        x: () => -(sectionRef.current!.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 0.5,
          start: "top top",
          end: () => `+=${sectionRef.current!.scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        pin.kill();
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={triggerRef} id="work" className="overflow-hidden bg-[#10120F]">
      <div 
        ref={sectionRef} 
        className="relative flex h-screen w-fit items-center px-[var(--gutter)] gap-[5vw]"
      >
        {/* Intro Card */}
        <div className="flex flex-col justify-center min-w-[35vw]">
          <span className="text-[10px] tracking-[0.5em] uppercase opacity-40 mb-4">[ N.005 ]</span>
          <h2 className="text-8xl font-black tracking-tighter uppercase mb-8">Work</h2>
          <p className="text-[11px] leading-relaxed uppercase tracking-widest opacity-40 max-w-xs">
            A selection of projects where design meets high-end engineering.
          </p>
        </div>

        {/* Project Cards */}
        {PROJECTS.map((project, index) => (
          <div 
            key={index} 
            className="group relative flex-shrink-0 w-[80vw] md:w-[40vw] h-[70vh] flex flex-col justify-between p-8 border border-[#C2CABB]/5 bg-[#10120F] hover:border-[#C2CABB]/20 transition-colors duration-500"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">( {project.category} )</span>
              <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">N.{project.number}</span>
            </div>

            <div className="relative w-full h-[60%] overflow-hidden">
              <motion.div 
                className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000"
                whileHover={{ scale: 1.05 }}
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-1000"
                />
              </motion.div>
            </div>

            <div className="flex flex-col">
              <h3 className="text-4xl font-black tracking-tighter uppercase mb-4">{project.title}</h3>
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-bold text-[#C2CABB]/60 hover:text-white transition-colors"
                  >
                    <FiGithub size={14} /> GitHub
                  </a>
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-bold text-[#C2CABB]/60 hover:text-white transition-colors"
                  >
                    <FiExternalLink size={14} /> Live
                  </a>
                </div>
                <div className="w-10 h-10 border border-[#C2CABB]/20 rounded-full flex items-center justify-center group-hover:bg-[#C2CABB] group-hover:text-[#10120F] transition-all duration-500">
                  →
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Closing Card */}
        <div className="flex flex-col justify-center min-w-[30vw] px-20">
          <h3 className="text-4xl font-black tracking-tighter uppercase opacity-20">More to come...</h3>
        </div>
      </div>
    </section>
  );
}
