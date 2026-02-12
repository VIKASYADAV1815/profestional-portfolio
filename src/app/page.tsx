"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutProfile from "@/components/AboutProfile";
import StickyAbout from "@/components/StickyAbout";
import Philosophy from "@/components/Philosophy";
import WorkArtboard from "@/components/WorkArtboard";
import Stack from "@/components/Stack";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative bg-[#10120F] text-[#C2CABB] selection:bg-[#C2CABB]/30">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <Navbar />
      
      <SmoothScroll>
        <div className={loading ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}>
          <Hero />
          <AboutProfile />
          <StickyAbout />
          <Philosophy />
          <WorkArtboard />
          <Stack />
          <Experience />
          <Contact />
        </div>
      </SmoothScroll>
    </main>
  );
}
