"use client";

import { motion } from "framer-motion";
import BlurText from "@/components/ui/BlurText";
import PillLabel from "@/components/ui/PillLabel";

const STEPS = [
  {
    num: 1,
    title: "Discovery & audit",
    description:
      "Deep-dive analysis of current workflows, systems, and processes to identify automation opportunities and calculate potential ROI.",
  },
  {
    num: 2,
    title: "Strategic planning",
    description:
      "Create custom automation blueprint with technology stack selection, integration planning and prioritized implementation timeline.",
  },
  {
    num: 3,
    title: "Design & development",
    description:
      "Build and configure your custom AI solutions with rigorous testing to ensure seamless integration performance.",
  },
  {
    num: 4,
    title: "Testing & validation",
    description:
      "Rigorous QA and performance testing across all workflows to guarantee reliability before deployment.",
  },
  {
    num: 5,
    title: "Deployment & launch",
    description:
      "Seamless go-live with zero downtime. Our team monitors every system during the critical launch window.",
  },
  {
    num: 6,
    title: "Optimization & growth",
    description:
      "Continuous monitoring, improvement cycles, and model retraining ensure peak performance as your business evolves.",
  },
];

export default function WorkProcess() {
  return (
    <section id="process" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="mb-6">
            <PillLabel>Work Process</PillLabel>
          </div>
          <BlurText
            text="How we build your AI automation empire"
            animateBy="words"
            direction="bottom"
            delay={90}
            stepDuration={0.45}
            className="text-5xl md:text-6xl font-semibold tracking-tight text-white text-center justify-center"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-6 text-lg md:text-xl text-white/45 max-w-2xl leading-relaxed"
          >
            Every step is designed to minimize disruption while maximizing
            results, ensuring you see measurable improvements within 30 days.
          </motion.p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: i * 0.12,
                duration: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="relative"
            >
              {/* Gradient line — draws from left to right */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="h-px w-full mb-8 origin-left"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(37,99,235,0.5), transparent)",
                }}
              />

              {/* Step pill */}
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/20 text-xs font-semibold tracking-widest uppercase text-[#2563eb]/70 mb-4">
                Step {step.num}
              </span>

              {/* Title */}
              <h3 className="text-3xl font-semibold text-white tracking-tight mb-3 leading-tight">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-lg text-white/50 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
