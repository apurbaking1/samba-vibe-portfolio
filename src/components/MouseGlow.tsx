"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useEffect } from "react";

export default function MouseGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  const background = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(79, 70, 229, 0.12), rgba(139, 92, 246, 0.06) 35%, transparent 65%)`;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[2]"
      style={{ background }}
      aria-hidden="true"
    />
  );
}