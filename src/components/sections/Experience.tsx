"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/profile";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative" aria-label="Work experience">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          subtitle="A track record of scaling Web3 brands through community-first growth."
        />

        <div className="space-y-6">
          {experience.map((item, i) => (
            <motion.article
              key={item.role + item.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="glass-glow group relative overflow-hidden rounded-2xl p-8 transition-shadow hover:shadow-[0_0_50px_rgba(79,70,229,0.15)]"
            >
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-indigo-500/5 blur-2xl transition-all group-hover:bg-indigo-500/10" />

              <div className="relative flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20">
                    <Briefcase className="h-5 w-5 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{item.role}</h3>
                    <p className="text-violet-300">{item.company}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wider text-slate-400">
                  {item.period}
                </span>
              </div>

              <p className="relative mt-4 text-sm leading-relaxed text-slate-400 md:text-base">
                {item.description}
              </p>

              <ul className="relative mt-5 space-y-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}