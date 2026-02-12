"use client";

import { useState, useEffect, useCallback } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";

export function useScramble(text: string, delay: number = 0, duration: number = 1000) {
  const [output, setOutput] = useState("");

  const scramble = useCallback(async () => {
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    const startTime = Date.now();
    const frame = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      const scrambled = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (progress > i / text.length) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setOutput(scrambled);

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    requestAnimationFrame(frame);
  }, [text, delay, duration]);

  useEffect(() => {
    scramble();
  }, [scramble]);

  return output;
}
