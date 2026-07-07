"use client";

import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeading from "@/components/SectionHeading";
import { stats } from "@/data/profile";

export default function Stats() {
  return (
    <section className="section-padding relative" aria-label="Statistics">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Impact"
          title="Numbers That Matter"
          subtitle="Measurable results across campaigns, communities, and partnerships."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}