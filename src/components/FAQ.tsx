"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqList = [
  {
    question: "Who can apply for the Motion Vault internship program?",
    answer:
      "Our program is open to university students across all academic years, recent graduates, and self-taught developers or digital creators. We prioritize demonstrated practical ability, problem-solving velocity, and a collaborative mindset over formal titles.",
  },
  {
    question: "Is previous professional work experience required to be selected?",
    answer:
      "No. While professional experience is a plus, we heavily weight personal projects, code repositories (GitHub), portfolio case studies, and technical writing/marketing samples. If you have built something meaningful, we want to see it.",
  },
  {
    question: "How much time should I expect to commit each week?",
    answer:
      "We offer flexible scheduling options to accommodate university semesters and personal obligations. Most cohorts run on a 20–30 hour per week schedule for part-time interns and 40 hours per week for full-time summer/winter cohorts.",
  },
  {
    question: "Are these positions remote, and how do team communications work?",
    answer:
      "Yes! Our team operates on a remote-first, asynchronous collaboration model. We use modern communication platforms and scheduled check-in syncs to ensure everyone stays aligned while maintaining deep focus blocks.",
  },
  {
    question: "What opportunities exist after successfully completing the internship?",
    answer:
      "Interns who demonstrate strong ownership, technical excellence, and cultural alignment receive structured pathways to transition into senior mentorship opportunities or full-time roles across the standalone Motion Vault ecosystem.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-3 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono uppercase tracking-widest mb-4"
          >
            FAQ
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Got Questions? <span className="text-[#D4AF37]">We Have Answers.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed font-sans"
          >
            Everything you need to know about the Motion Vault internship experience, eligibility, and application workflow.
          </motion.p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqList.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#141414] border-[#D4AF37]/60 shadow-lg shadow-black/40"
                    : "bg-[#141414]/60 border-[#D4AF37]/20 hover:border-[#D4AF37]/40"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-6 px-6 sm:px-8 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-bold text-lg sm:text-xl text-white flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors ${isOpen ? "text-[#D4AF37]" : "text-[#A0A0A0]"}`} />
                    <span>{faq.question}</span>
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 border ${
                      isOpen
                        ? "bg-[#D4AF37] border-[#D4AF37] text-[#0B0B0B] rotate-180"
                        : "bg-[#0B0B0B] border-[#D4AF37]/30 text-[#D4AF37]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-5 h-5 stroke-[2.5]" /> : <Plus className="w-5 h-5 stroke-[2.5]" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 sm:px-8 pb-7 pt-2 text-sm sm:text-base text-[#A0A0A0] leading-relaxed border-t border-[#D4AF37]/10 font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
