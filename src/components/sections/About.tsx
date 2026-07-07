"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { profile, languages } from "@/data/profile";
import { fadeInUp } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="section-padding relative" aria-label="About">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Driving Web3 Growth at Scale"
          subtitle="Bridging founders, communities, and influencers across the global crypto ecosystem."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-glow rounded-2xl p-8"
          >
            <p className="text-base leading-relaxed text-slate-300 md:text-lg">
              {profile.bio}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Focus", value: "Community Growth" },
                { label: "Network", value: "Global Web3" },
                { label: "Platforms", value: "X · Telegram" },
                { label: "Availability", value: "Open to Partner" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs tracking-wider text-slate-500 uppercase">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-glow rounded-2xl p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20">
                <Languages className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-semibold">Languages</h3>
            </div>

            <div className="space-y-6">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">{lang.name}</p>
                      <p className="text-sm text-slate-400">{lang.level}</p>
                    </div>
                    <span className="text-sm font-medium text-cyan-400">{lang.percent}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}