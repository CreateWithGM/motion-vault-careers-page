"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, Sparkles, MessageSquare, HeartHandshake, Lightbulb } from "lucide-react";

const criteria = [
  {
    icon: GraduationCap,
    title: "Students or Recent Graduates",
    description:
      "Open to university students across all academic years, recent graduates, and self-taught developers or digital creators with strong portfolio demonstrations.",
  },
  {
    icon: Sparkles,
    title: "Passion for Technology & Learning",
    description:
      "Demonstrated curiosity, continuous self-education, and a deep, self-driven enthusiasm for mastering modern frameworks, tools, and best practices.",
  },
  {
    icon: MessageSquare,
    title: "Basic Communication Skills",
    description:
      "The ability to articulate technical concepts clearly, ask thoughtful clarifying questions, and maintain well-organized project documentation.",
  },
  {
    icon: HeartHandshake,
    title: "Willingness to Collaborate",
    description:
      "A proactive, team-oriented mindset with the openness to share insights, engage in code reviews, and give as well as receive constructive feedback.",
  },
  {
    icon: Lightbulb,
    title: "Strong Problem-Solving Mindset",
    description:
      "An analytical, resilient approach to debugging challenges, exploring innovative solutions, and thinking critically through complex digital roadblocks.",
  },
];

export default function Eligibility() {
  return (
    <section id="eligibility" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-3 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono uppercase tracking-widest mb-4"
          >
            Eligibility Criteria
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Who We <span className="text-[#D4AF37]">Look For</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed font-sans"
          >
            We value ambition, practical skill, and collaborative velocity over formal titles. Here are the foundational qualities required across our internship cohorts.
          </motion.p>
        </div>

        {/* 5 Criteria Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {criteria.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-2xl bg-[#141414] border border-[#D4AF37]/20 hover:border-[#D4AF37]/55 p-8 transition-all duration-300 shadow-lg shadow-black/40 flex flex-col justify-between overflow-hidden ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Sheen on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/0 group-hover:via-[#D4AF37] to-transparent transition-all duration-500" />

                <div>
                  {/* Top Bar with Icon and Checkmark */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0B] transition-all duration-300 shadow-sm">
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-200">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Tag */}
                <div className="mt-8 pt-4 border-t border-[#D4AF37]/10 flex items-center justify-between text-xs font-mono text-[#D4AF37]/70">
                  <span>CRITERION // 0{index + 1}</span>
                  <span className="font-semibold uppercase tracking-wider text-white/80 group-hover:text-[#D4AF37]">
                    Required Quality
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
