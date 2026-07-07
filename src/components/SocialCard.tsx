"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getIcon } from "./IconMap";

interface SocialCardProps {
  label: string;
  handle: string;
  href: string;
  description: string;
  gradient: string;
  glow: string;
  icon: string;
  index: number;
}

export default function SocialCard({
  label,
  handle,
  href,
  description,
  gradient,
  glow,
  icon,
  index,
}: SocialCardProps) {
  const Icon = getIcon(icon);

  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto") ? undefined : "_blank"}
      rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`group relative block overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} p-6 backdrop-blur-xl`}
      style={{
        boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05) inset`,
      }}
      aria-label={`${label}: ${handle}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ boxShadow: `0 0 60px ${glow}, inset 0 0 40px ${glow}` }}
      />

      <div className="social-card-shine pointer-events-none absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10">
        <div className="mb-5 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-indigo-400/40 group-hover:bg-indigo-500/15 group-hover:shadow-[0_0_24px_rgba(79,70,229,0.35)]">
            <Icon className="h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110" />
          </div>
          <ArrowUpRight className="h-5 w-5 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
        </div>

        <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">{label}</p>
        <h3 className="mt-1 font-display text-lg font-semibold text-white transition-colors group-hover:text-cyan-300">
          {handle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300">
          {description}
        </p>
      </div>

      <div className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.a>
  );
}