"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { timeline } from "@/data/profile";

export default function Timeline() {
  return (
    <section id="timeline" className="section-padding relative" aria-label="Career timeline">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Journey"
          title="Timeline"
          subtitle="Key milestones in my Web3 growth career."
        />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-400 md:left-1/2 md:-translate-x-px" />

          {timeline.map((item, i) => (
            <motion.div
              key={item.year + item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1 }}
              className={`relative mb-10 flex items-start gap-8 md:mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className={`hidden flex-1 md:block ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                {i % 2 === 0 && (
                  <div className="glass-glow inline-block rounded-2xl p-6 text-left">
                    <span className="text-sm font-bold text-cyan-400">{item.year}</span>
                    <h3 className="mt-1 font-display font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                  </div>
                )}
              </div>

              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-indigo-500 bg-[#050816] shadow-[0_0_20px_rgba(79,70,229,0.4)]">
                <span className="text-xs font-bold text-indigo-300">{item.year.slice(2)}</span>
              </div>

              <div className={`flex-1 md:hidden ${i % 2 !== 0 ? "" : ""}`}>
                <div className="glass-glow rounded-2xl p-6">
                  <span className="text-sm font-bold text-cyan-400">{item.year}</span>
                  <h3 className="mt-1 font-display font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                </div>
              </div>

              <div className={`hidden flex-1 md:block ${i % 2 !== 0 ? "text-left" : ""}`}>
                {i % 2 !== 0 && (
                  <div className="glass-glow inline-block rounded-2xl p-6 text-left">
                    <span className="text-sm font-bold text-cyan-400">{item.year}</span>
                    <h3 className="mt-1 font-display font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}