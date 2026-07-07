"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import { profile } from "@/data/profile";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-label="Introduction"
    >
      <AnimatedBackground />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pt-32 pb-20 lg:grid-cols-2 lg:gap-16"
      >
        <div className="order-2 lg:order-1">
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium tracking-widest text-indigo-300 uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              Web3 Growth Professional
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-display text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="mt-2 font-display text-xl text-violet-300 sm:text-2xl">
            @{profile.handle}
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-4 flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4 text-cyan-400" />
            {profile.location}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="btn-primary group flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white"
            >
              Work With Me
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#experience"
              className="btn-outline flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold text-slate-200"
            >
              View Experience
            </a>
          </motion.div>
        </div>

        <motion.div variants={fadeInUp} className="order-1 flex justify-center lg:order-2">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/40 via-violet-500/30 to-cyan-400/30 blur-3xl" />
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glow-border relative rounded-3xl p-1"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#050816]">
                <Image
                  src={profile.avatar}
                  alt={`${profile.name} profile photo`}
                  width={400}
                  height={400}
                  className="h-72 w-72 object-cover sm:h-80 sm:w-80 lg:h-96 lg:w-96"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/60 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 h-16 w-16 rounded-full border border-dashed border-indigo-400/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full border border-dashed border-cyan-400/20"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}