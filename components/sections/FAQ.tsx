"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BlurText from "@/components/ui/BlurText";
import PillLabel from "@/components/ui/PillLabel";

const FAQ_ITEMS = [
  {
    question: "How quickly will we see measurable results from AI automation?",
    answer:
      "Most clients begin seeing measurable improvements within a few weeks as automation streamlines their processes. Significant productivity and efficiency gains typically appear within the first few months of implementation.",
  },
  {
    question: "Do we need technical expertise or will you handle everything?",
    answer:
      "No technical expertise required. Our team handles the entire implementation from discovery to deployment. Your team simply uses the automated systems we build.",
  },
  {
    question:
      "How do you ensure our sensitive business data remains secure?",
    answer:
      "We implement enterprise-grade encryption, SOC 2 compliance, and strict data handling protocols. Your data never leaves your infrastructure unless explicitly authorized.",
  },
  {
    question:
      "What if our existing software systems aren't compatible with AI automation?",
    answer:
      "We've integrated with 200+ platforms and build custom connectors for legacy systems. Compatibility is rarely a barrier — we find a way.",
  },
];

function AccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: (typeof FAQ_ITEMS)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="rounded-2xl overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 40%, transparent 60%, rgba(37,99,235,0.04) 100%)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.2), 0 0 0 1px rgba(37,99,235,0.1)",
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-8 py-6 text-left group"
      >
        <span className="text-xl font-semibold text-white pr-8 leading-snug">
          {item.question}
        </span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
          style={{
            background: isOpen ? "rgba(37,99,235,0.2)" : "rgba(255,255,255,0.06)",
            border: `1px solid ${isOpen ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.1)"}`,
          }}
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="text-white/60 text-lg leading-none block"
            style={{ marginTop: "-2px" }}
          >
            +
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="px-8 pb-6 text-lg text-white/50 leading-relaxed">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="mb-6">
            <PillLabel>FAQ Questions</PillLabel>
          </div>
          <BlurText
            text="Got questions? We've got clear answers"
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
            Considering AI automation for your business but have questions about
            implementation, costs, or results? You&apos;re not alone.
          </motion.p>
        </div>

        {/* Accordion */}
        <div className="max-w-4xl mx-auto flex flex-col gap-3">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
