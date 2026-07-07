"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="mb-14 text-center"
    >
      <span className="mb-4 inline-block text-xs font-semibold tracking-[0.25em] text-cyan-400 uppercase">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400 md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}