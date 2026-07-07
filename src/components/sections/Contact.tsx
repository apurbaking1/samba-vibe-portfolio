"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { CheckCircle, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SocialCard from "@/components/SocialCard";
import { profile, socialLinks } from "@/data/profile";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`Partnership Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      form.reset();
    }, 800);
  };

  return (
    <section id="contact" className="section-padding relative" aria-label="Contact">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          subtitle="Open for ambassador roles, partnership opportunities, and Web3 growth collaborations."
        />

        <div className="mb-14 grid gap-6 sm:grid-cols-2">
          {socialLinks.map((link, i) => (
            <SocialCard key={link.id} {...link} index={i} />
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-glow rounded-2xl p-8"
            aria-label="Contact form"
          >
            <h3 className="mb-6 font-display text-xl font-semibold">Send a Message</h3>

            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-400/50 focus:shadow-[0_0_20px_rgba(79,70,229,0.15)]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-slate-400">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-400/50 focus:shadow-[0_0_20px_rgba(79,70,229,0.15)]"
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-400/50 focus:shadow-[0_0_20px_rgba(79,70,229,0.15)]"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-cyan-400"
                  role="status"
                >
                  <CheckCircle className="h-4 w-4" />
                  Opening your email client — message ready to send!
                </motion.p>
              )}
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-glow flex flex-col justify-center rounded-2xl p-8"
          >
            <h3 className="font-display text-2xl font-bold">
              Ready to <span className="gradient-text">scale</span> your Web3 brand?
            </h3>
            <p className="mt-4 leading-relaxed text-slate-400">
              Whether you&apos;re a founder seeking growth, an investor scouting talent, or a protocol looking for ambassador partnerships — I&apos;d love to connect.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Ambassador & KOL program management",
                "Telegram & X community activation",
                "Partnership outreach & campaign strategy",
                "Bilingual content (English & Bangla)",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                  {item}
                </div>
              ))}
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="btn-outline mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
            >
              {profile.email}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}