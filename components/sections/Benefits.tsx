"use client";

import { motion } from "framer-motion";
import { 
  DollarSign, 
  Heart, 
  ShoppingBag, 
  Settings, 
  Laptop, 
  Radio 
} from "lucide-react";
import BlurText from "@/components/ui/BlurText";
import PillLabel from "@/components/ui/PillLabel";
import GlowCard from "@/components/ui/GlowCard";

const INDUSTRIES = [
  {
    icon: <DollarSign className="w-6 h-6 text-[#2563eb]" strokeWidth={1.5} />,
    title: "Financial Services",
    metric: "25+",
    metricLabel: "Active Projects",
    description:
      "Delivering advanced analytics, risk intelligence and regulatory compliance solutions for banks, insurers and capital markets.",
  },
  {
    icon: <Heart className="w-6 h-6 text-[#2563eb]" strokeWidth={1.5} />,
    title: "Healthcare",
    metric: "18+",
    metricLabel: "Active Projects",
    description:
      "Enabling patient outcome improvements, operational efficiency and clinical data intelligence for healthcare providers.",
  },
  {
    icon: <ShoppingBag className="w-6 h-6 text-[#2563eb]" strokeWidth={1.5} />,
    title: "Retail & E-Commerce",
    metric: "32+",
    metricLabel: "Active Projects",
    description:
      "Powering personalization engines, demand forecasting and customer analytics for modern retail businesses.",
  },
  {
    icon: <Settings className="w-6 h-6 text-[#2563eb]" strokeWidth={1.5} />,
    title: "Manufacturing",
    metric: "22+",
    metricLabel: "Active Projects",
    description:
      "Driving operational excellence through predictive maintenance, supply chain optimization and quality intelligence.",
  },
  {
    icon: <Laptop className="w-6 h-6 text-[#2563eb]" strokeWidth={1.5} />,
    title: "Technology",
    metric: "40+",
    metricLabel: "Active Projects",
    description:
      "Accelerating product development and data platform modernization for SaaS, fintech and enterprise software companies.",
  },
  {
    icon: <Radio className="w-6 h-6 text-[#2563eb]" strokeWidth={1.5} />,
    title: "Telecommunications",
    metric: "15+",
    metricLabel: "Active Projects",
    description:
      "Enhancing network analytics, churn prediction and revenue assurance capabilities for telecom operators.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="relative py-32 overflow-hidden">
      {/* Top arc glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="absolute top-0 left-0 right-0 h-[200px] overflow-hidden pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(37,99,235,0.35) 0%, rgba(37,99,235,0.0) 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="mb-6">
            <PillLabel>Industry Presence</PillLabel>
          </div>
          <BlurText
            text="Serving Diverse Industries"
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
            transition={{ delay: 0.4, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-6 text-lg md:text-xl text-white/45 max-w-3xl leading-relaxed"
          >
            Iitil serves a diverse range of industries, enabling organizations to modernize
            operations, enhance customer experiences and achieve operational excellence. Our
            cross-industry experience allows us to bring best practices and innovative approaches
            to every engagement.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {INDUSTRIES.map((industry, i) => (
            <GlowCard key={i} delay={i * 0.08}>
              <div className="flex items-center justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(37,99,235,0.15)",
                    border: "1px solid rgba(37,99,235,0.3)",
                  }}
                >
                  {industry.icon}
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-white leading-none">{industry.metric}</p>
                  <p className="text-xs text-white/40 mt-0.5">{industry.metricLabel}</p>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 tracking-tight leading-tight">
                {industry.title}
              </h3>
              <p className="text-base text-white/50 leading-relaxed">
                {industry.description}
              </p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}