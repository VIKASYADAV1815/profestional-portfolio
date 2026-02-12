"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative min-h-screen flex flex-col justify-center bg-[#10120F] px-[var(--gutter)] py-[var(--section-padding)]">
      <div className="w-full flex justify-between items-start mb-32">
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">[ N.007 ]</span>
        <span className="text-[10px] tracking-[0.5em] uppercase opacity-40">( experience. )</span>
      </div>

      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="mb-20 md:mb-0"
          >
            <h3 className="text-[15vw] md:text-[12vw] font-black leading-[0.8] tracking-[-0.05em] uppercase">
              <Counter value={5} suffix="+" /> <br />
              Years
            </h3>
            <p className="text-[11px] leading-relaxed uppercase tracking-[0.3em] opacity-40 max-w-sm mt-12">
              Building high-performance production systems and digital experiences where every pixel and line of code matters.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-16">
            {[
              { label: "Projects Delivered", value: 40 },
              { label: "Collaborations", value: 25 },
              { label: "System Uptime", value: 99, suffix: "%" },
              { label: "Cups of Coffee", value: 999, suffix: "+" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4 border-t border-[#C2CABB]/10 pt-8"
              >
                <span className="text-4xl font-black tracking-tighter uppercase tabular-nums">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-[9px] tracking-[0.4em] uppercase opacity-40 font-bold">
                  ( {stat.label} )
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
