"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import BlurText from "@/components/ui/BlurText";
import PillLabel from "@/components/ui/PillLabel";
import GlowCard from "@/components/ui/GlowCard";
import AnimatedButton from "@/components/ui/AnimatedButton"; 

/* ────────────────────────────────────────────────────────────────
   Shared animation helpers
──────────────────────────────────────────────────────────────── */
const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay, duration: 0.7, ease: EASE },
});

/* ────────────────────────────────────────────────────────────────
   Section 1 — Hero
──────────────────────────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Subtle parallax: background moves up at half speed
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* ── Parallax background layer ── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 40%, rgba(37,99,235,0.13) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </motion.div>

      {/* ── Floating gradient orbs ── */}
      <motion.div
        animate={{ y: [0, -24, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
        className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)",
        }}
      />
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.15, 0.4, 0.15] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2.5,
        }}
        aria-hidden
        className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full pointer-events-none will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
        }}
      />
      <motion.div
        animate={{ y: [0, 14, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        aria-hidden
        className="absolute top-1/2 right-1/3 w-40 h-40 rounded-full pointer-events-none will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-32 pb-20 max-w-5xl mx-auto w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: EASE }}
          className="mb-8"
        >
          <PillLabel>About Us</PillLabel>
        </motion.div>

        {/* Heading */}
        <BlurText
          text="Bridging Data Complexity and Business Clarity"
          animateBy="words"
          direction="bottom"
          delay={80}
          stepDuration={0.5}
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white text-center leading-[1.15] max-w-4xl justify-center"
        />

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
          className="mt-8 text-lg md:text-xl text-white/50 text-center max-w-4xl leading-relaxed"
        >
          Iitil is a forward-thinking data intelligence and technology company
          focused on helping organizations unlock the full potential of their
          data assets.
        </motion.p>

       
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(2,8,23,1) 100%)",
        }}
      />
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   Data Intelligence Visual (for Section 2 right panel)
──────────────────────────────────────────────────────────────── */
function DataIntelligenceVisual() {
  const nodes = [
    { label: "Analytics", color: "#2563eb", x: 50, y: 18 },
    { label: "AI / ML", color: "#3b82f6", x: 20, y: 46 },
    { label: "Cloud", color: "#60a5fa", x: 80, y: 46 },
    { label: "DevOps", color: "#1d4ed8", x: 35, y: 74 },
    { label: "Enterprise", color: "#2563eb", x: 65, y: 74 },
  ];

  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
    [1, 2],
    [3, 4],
  ];

  return (
    <div
      className="relative w-full h-full rounded-2xl overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(10,20,40,0.95) 0%, rgba(7,14,26,1) 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        minHeight: "380px",
      }}
    >
      {/* Top label */}
      <div className="absolute top-5 left-5 flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full bg-[#2563eb]"
          style={{ boxShadow: "0 0 6px rgba(37,99,235,0.8)" }}
        />
        <span className="text-xs text-white/30 font-medium tracking-widest uppercase">
          Data Intelligence Platform
        </span>
      </div>

      {/* SVG node graph */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        style={{ padding: "8%" }}
      >
        {/* Edges */}
        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="rgba(37,99,235,0.2)"
            strokeWidth="0.6"
            strokeDasharray="2 2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((n, i) => (
          <g key={n.label}>
            {/* Outer glow ring */}
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="4.5"
              fill="none"
              stroke={n.color}
              strokeWidth="0.5"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.3, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
            />
            {/* Core dot */}
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="2.2"
              fill={n.color}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.5 + i * 0.12,
                duration: 0.5,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
            />
          </g>
        ))}
      </svg>

      {/* Labels — positioned absolutely */}
      {nodes.map((n, i) => (
        <motion.div
          key={n.label}
          className="absolute flex items-center justify-center px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap"
          style={{
            left: `${n.x}%`,
            top: `${n.y + 10}%`,
            transform: "translateX(-50%)",
            background: `${n.color}18`,
            border: `1px solid ${n.color}35`,
            color: n.color,
          }}
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
        >
          {n.label}
        </motion.div>
      ))}

      {/* Center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(37,99,235,0.07) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   Section 2 — Company Overview
──────────────────────────────────────────────────────────────── */
function CompanyOverviewSection() {
  return (
    <section className="relative py-28 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left — content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="mb-6">
              <PillLabel>Company Overview</PillLabel>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.2] mb-6">
              A Strategic Partner in Data &amp; Technology
            </h2>
            <div className="flex flex-col gap-4 text-white/50 text-base md:text-lg leading-relaxed">
              <p>
                Iitil is a forward-thinking data intelligence and technology company
                focused on helping organizations unlock the full potential of their
                data assets.
              </p>
              <p>
                With a strong foundation in analytics, engineering and enterprise
                technology, Iitil bridges the gap between data complexity and
                business clarity.
              </p>
              <p>
                Our approach is rooted in understanding business challenges first
                and then applying the right combination of data strategies and
                technological solutions to address them effectively.
              </p>
            </div>

            {/* Horizontal rule divider */}
            <div
              className="my-8 h-px w-full"
              style={{
                background:
                  "linear-gradient(to right, rgba(37,99,235,0.4), transparent)",
              }}
            />

            {/* Key facts */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Founded", value: "2018" },
                { label: "Headquarters", value: "Hyderabad, India" },
                { label: "Parent Brand", value: "A YAKA Brand" },
                { label: "Entity", value: "Crediple India Pvt. Ltd." },
              ].map((f) => (
                <div key={f.label}>
                  <p className="text-xs text-white/30 tracking-widest uppercase mb-0.5">
                    {f.label}
                  </p>
                  <p className="text-sm font-semibold text-white/80">{f.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
            className="h-[420px]"
          >
            <DataIntelligenceVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   Section 3 — Vision / Mission / Leadership
──────────────────────────────────────────────────────────────── */
const VML_CARDS = [
  {
    letter: "V",
    label: "Vision",
    color: "#2563eb",
    content:
      "To become a globally recognized leader in data intelligence and technology solutions, enabling organizations to make intelligent decisions and achieve sustainable growth through innovation.",
  },
  {
    letter: "M",
    label: "Mission",
    color: "#3b82f6",
    content:
      "To deliver reliable, scalable and intelligent solutions that empower businesses to leverage data for strategic advantage, operational efficiency and continuous innovation.",
  },
  {
    letter: "L",
    label: "Leadership",
    color: "#60a5fa",
    content:
      "Iitil is led by a team of experienced professionals with deep expertise across data science, technology architecture and enterprise operations. The leadership team brings a strong combination of strategic vision and execution capability, ensuring measurable value for every engagement.",
  },
];

function VMLSection() {
  return (
    <section className="relative py-28 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(37,99,235,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="mb-6">
            <PillLabel>Our Foundation</PillLabel>
          </div>
          <BlurText
            text="Vision, Mission & Leadership"
            animateBy="words"
            direction="bottom"
            delay={90}
            stepDuration={0.45}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white text-center justify-center"
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VML_CARDS.map((card, i) => (
            <GlowCard key={card.label} delay={i * 0.12}>
              {/* Large letter */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl font-extrabold"
                style={{
                  background: `${card.color}18`,
                  border: `1px solid ${card.color}35`,
                  color: card.color,
                }}
              >
                {card.letter}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">
                {card.label}
              </h3>
              <p className="text-base text-white/50 leading-relaxed">
                {card.content}
              </p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   Section 4 — Our Approach Timeline (Updated with 4 Steps)
──────────────────────────────────────────────────────────────── */
const TIMELINE_STEPS = [
  {
    num: "01",
    title: "Understanding Business",
    description:
      "We begin by deeply analyzing business requirements, challenges, and objectives. This discovery phase ensures that every solution we design is contextually relevant and strategically aligned.",
    color: "#2563eb",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Designing Solution",
    description:
      "We architect solutions that leverage data, AI and cloud technologies effectively. Our design process is iterative, collaborative and always outcome-focused.",
    color: "#3b82f6",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Executing with Precision",
    description:
      "We ensure seamless implementation with measurable outcomes. Our delivery frameworks prioritize quality, timelines and client satisfaction at every milestone.",
    color: "#60a5fa",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Optimising & Scaling",
    description:
      "Post-deployment, we continuously monitor, refine, and optimize system architectures. This ensures peak data delivery speeds, cost efficiency, and seamless scale as infrastructure loads grow.",
    color: "#93c5fd",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Track scroll state safely across the timeline content space
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.7", "end 0.25"],
  });

  // Maps vertical view bounds cleanly to top-down polygon clip coordinates
  const clipPathValue = useTransform(
    scrollYProgress,
    [0, 1],
    ["polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)", "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"]
  );

  return (
    <section ref={sectionRef} className="relative py-28 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="mb-6">
            <PillLabel>Our Approach</PillLabel>
          </div>
          <BlurText
            text="A Proven Framework for Delivering Business Value"
            animateBy="words"
            direction="bottom"
            delay={80}
            stepDuration={0.45}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white text-center justify-center"
          />
          <motion.p
            {...fadeUp(0.4)}
            className="mt-6 text-lg text-white/45 max-w-xl leading-relaxed"
          >
            Our approach is built on four key pillars that ensure every
            engagement delivers lasting, measurable business value.
          </motion.p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Desktop center line / Mobile left line */}
          <div
            className="absolute left-6 md:left-1/2 top-4 bottom-4 flex justify-center"
            style={{ width: "2px", transform: "translateX(-50%)" }}
          >
            {/* Background static Track Line */}
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: "rgba(255, 255, 255, 0.05)" }}
            />
            
            {/* Dynamic Animated Gradient Fill Layer */}
            <motion.div
              className="absolute inset-0 rounded-full origin-top"
              style={{
                background: "linear-gradient(to bottom, #2563eb 0%, #3b82f6 40%, #60a5fa 75%, rgba(147, 197, 253, 0.2) 100%)",
                clipPath: clipPathValue,
              }}
            />
          </div>

          {/* Steps list mapping */}
          <div className="flex flex-col gap-0">
            {TIMELINE_STEPS.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    delay: 0.1 + i * 0.15,
                    duration: 0.7,
                    ease: EASE,
                  }}
                  className={`relative flex items-start md:items-center gap-8 pb-16 md:pb-20
                    ${isEven ? "md:flex-row" : "md:flex-row-reverse"}
                    pl-16 md:pl-0`}
                >
                  {/* Desktop: half-width content block */}
                  <div className="flex-1 md:max-w-[calc(50%-3rem)]">
                    <div
                      className={`rounded-2xl p-7 ${isEven ? "md:ml-auto" : ""}`}
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 40%, transparent 60%, rgba(37,99,235,0.04) 100%)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        boxShadow:
                          "inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px rgba(37,99,235,0.08)",
                      }}
                    >
                      <span
                        className="text-xs font-bold tracking-widest mb-3 block"
                        style={{ color: step.color }}
                      >
                        STEP {step.num}
                      </span>
                      <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-base text-white/50 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Icon Indicator Badge */}
                  <div className="absolute left-6 md:left-1/2 top-7 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 flex items-center justify-center">
                    <div
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 bg-[#020817]"
                      style={{
                        border: `2px solid ${step.color}`,
                        boxShadow: `0 0 16px ${step.color}30`,
                        color: step.color,
                      }}
                    >
                      {step.icon}
                    </div>
                  </div>

                  {/* Spacer for structural balance */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   Section 5 — Why Organizations Choose IITIL
──────────────────────────────────────────────────────────────── */
const WHY_CARDS = [
  {
    icon: (
      <svg className="w-6 h-6 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Data-Driven Decision Making",
    description:
      "We embed intelligence into every layer of your organization, transforming raw data into strategic assets that guide confident, evidence-based decisions.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Enterprise Scalability",
    description:
      "Our architectures are designed to grow alongside your business. Whether you are processing gigabytes or petabytes, Iitil solutions scale without rework.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Innovation Focus",
    description:
      "We stay at the frontier of AI, machine learning, and cloud technologies, continuously bringing emerging capabilities to solve real business problems.",
  },
  {
    icon: (
      <svg className="w-6 h-6 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Execution Excellence",
    description:
      "Strong project management and delivery frameworks ensure every engagement is completed on time, within budget, and to the highest quality standard.",
  },
];

function WhyChooseSection() {
  return (
    <section className="relative py-28 md:py-32 overflow-hidden">
      {/* Top arc glow */}
      <div
        className="absolute top-0 left-0 right-0 h-[200px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(37,99,235,0.25) 0%, rgba(37,99,235,0.0) 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="mb-6">
            <PillLabel>Why Iitil</PillLabel>
          </div>
          <BlurText
            text="Why Organizations Choose IITIL"
            animateBy="words"
            direction="bottom"
            delay={80}
            stepDuration={0.45}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white text-center justify-center"
          />
          <motion.p
            {...fadeUp(0.4)}
            className="mt-6 text-lg md:text-xl text-white/45 max-w-2xl leading-relaxed"
          >
            From strategy to execution, Iitil partners with organizations to
            deliver outcomes that matter.
          </motion.p>
        </div>

        {/* 2×2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {WHY_CARDS.map((card, i) => (
            <GlowCard key={i} delay={i * 0.1}>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: "rgba(37,99,235,0.15)",
                  border: "1px solid rgba(37,99,235,0.3)",
                }}
              >
                {card.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight leading-tight">
                {card.title}
              </h3>
              <p className="text-lg text-white/50 leading-relaxed">
                {card.description}
              </p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   Section 6 — CTA
──────────────────────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          className="relative rounded-3xl px-8 py-20 flex flex-col items-center text-center overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 40%, transparent 60%, rgba(37,99,235,0.06) 100%)",
            backgroundImage:
              "radial-gradient(circle, rgba(37,99,235,0.1) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(37,99,235,0.2)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.2), 0 0 0 1px rgba(37,99,235,0.1)",
          }}
        >
          {/* Inner glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(37,99,235,0.15) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-6">
              <PillLabel>Get Started</PillLabel>
            </div>

            <BlurText
              text="Ready to Transform Your Business with Intelligent Data Solutions?"
              animateBy="words"
              direction="bottom"
              delay={80}
              stepDuration={0.4}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white text-center justify-center max-w-3xl"
            />

            <motion.p
              {...fadeUp(0.4)}
              className="mt-6 text-lg text-white/50 max-w-xl leading-relaxed"
            >
              Partner with IITIL to unlock actionable insights, accelerate
              innovation, and achieve measurable business outcomes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
              className="mt-10 flex flex-col sm:flex-row gap-4 items-center"
            >
              <AnimatedButton variant="primary" href="/reach-us">
                Get In Touch
              </AnimatedButton>
              <AnimatedButton variant="ghost" href="/reach-us">
                Talk to a Specialist
              </AnimatedButton>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   Root export
──────────────────────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#020817]">
      <Navbar />
      <HeroSection />
      <CompanyOverviewSection />
      <VMLSection />
      <TimelineSection />
      <WhyChooseSection />
      <CTASection />
      <Footer />
    </main>
  );
}
