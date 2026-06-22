"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BlurText from "@/components/ui/BlurText";
import AnimatedButton from "@/components/ui/AnimatedButton";

const MARQUEE_LOGOS = [
  "Analytics",
  "Big Data",
  "Data Science",
  "Cloud Architecture",
  "AI & ML",
  "Data Governance",
  "Business Intelligence",
  "Scalable Systems",
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xRow1 = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const xRow2 = useTransform(scrollYProgress, [0, 1], ["-10%", "0%"]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(37,99,235,0.12) 0%, transparent 70%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-32 pb-0 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-10 backdrop-blur-sm"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#2563eb]"
            style={{ boxShadow: "0 0 6px rgba(37,99,235,0.8)" }}
          />
          <span className="text-sm text-white/70 font-medium tracking-wide">
            Data Intelligence
          </span>
        </motion.div>

        <BlurText
          text="Transforming Data into Intelligent Business Outcomes"
          animateBy="words"
          direction="bottom"
          delay={80}
          stepDuration={0.5}
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white text-center leading-[1.15] max-w-4xl justify-center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-8 text-lg text-white/50 text-center max-w-4xl leading-relaxed flex flex-col gap-3"
        >
          <p>
            At Iitil, we empower modern enterprises to outperform industry competition by turning 
            complex datasets into actionable strategies, advanced analytic models, intelligent cloud 
            operations, and highly scalable enterprise digital architectures designed for future growth.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <AnimatedButton variant="primary" href="/reach-us">
            Get In Touch
          </AnimatedButton>
          <AnimatedButton variant="ghost" href="/reach-us">
            Talk to a Specialist
          </AnimatedButton>
        </motion.div>
      </div>

      <div className="relative z-10 w-full mt-20 max-w-6xl mx-auto overflow-hidden">
        <div
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
          }}
        >
          <div className="flex overflow-hidden mb-4 select-none">
            <motion.div 
              style={{ x: xRow1 }} 
              className="flex whitespace-nowrap gap-16"
            >
              {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((logo, i) => (
                <span
                  key={i}
                  className="text-sm md:text-base text-white/30 tracking-widest uppercase font-medium flex items-center gap-16"
                >
                  {logo}
                  <span className="text-white/15">•</span>
                </span>
              ))}
            </motion.div>
          </div>

          <div className="flex overflow-hidden select-none">
            <motion.div 
              style={{ x: xRow2 }} 
              className="flex whitespace-nowrap gap-16"
            >
              {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS, ...MARQUEE_LOGOS]
                .reverse()
                .map((logo, i) => (
                  <span
                    key={i}
                    className="text-sm md:text-base text-white/20 tracking-widest uppercase font-medium flex items-center gap-16"
                  >
                    {logo}
                    <span className="text-white/10">•</span>
                  </span>
                ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}