"use client";

import React from "react";
import { motion } from "framer-motion";
import { Send, FileSearch, MessageSquare, Award, Rocket } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Send,
    title: "Submit Application",
    description:
      "Complete our quick online registration form through the Motion Vault Internship Registration Portal, highlighting your preferred domain.",
  },
  {
    step: "02",
    icon: FileSearch,
    title: "Application Review",
    description:
      "Our domain leads review your background, past projects, code repositories, or writing/marketing portfolio samples.",
  },
  {
    step: "03",
    icon: MessageSquare,
    title: "Interview & Discussion",
    description:
      "A friendly, conversational chat to explore your problem-solving velocity, technical interests, and alignment with our collaborative culture.",
  },
  {
    step: "04",
    icon: Award,
    title: "Selection & Offer",
    description:
      "Successful candidates receive formal placement details, cohort schedule information, and comprehensive onboarding documentation.",
  },
  {
    step: "05",
    icon: Rocket,
    title: "Start Your Internship",
    description:
      "Meet your mentors, get oriented with the Black & Gold design/tech ecosystem, and begin shipping real-world production projects!",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-3 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono uppercase tracking-widest mb-4"
          >
            Application Process
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Your Journey From{" "}
            <span className="text-[#D4AF37]">Applicant to Intern</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed font-sans"
          >
            We value straightforward, transparent evaluation without unnecessary friction. Here is the exact step-by-step roadmap to launch your career with us.
          </motion.p>
        </div>

        {/* 5-Step Timeline Container */}
        <div className="relative">
          {/* Timeline Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37]/25 via-[#D4AF37]/55 to-[#D4AF37]/25 -translate-y-12 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <React.Fragment key={item.step}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    whileHover={{ y: -6 }}
                    className="group relative rounded-2xl bg-[#141414] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 p-6 sm:p-7 transition-all duration-300 shadow-lg shadow-black/40 flex flex-col justify-between w-full"
                  >
                    {/* Top Step Number Circle */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-mono font-bold text-lg group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0B] transition-all duration-300 shadow-sm">
                        {item.step}
                      </div>
                      <div className="text-[#A0A0A0] group-hover:text-[#D4AF37] transition-colors">
                        <IconComponent className="w-6 h-6 stroke-[2]" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-200">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed font-sans flex-grow">
                      {item.description}
                    </p>

                    {/* Bottom Indicator */}
                    <div className="mt-6 pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between text-[11px] font-mono text-[#D4AF37]/70">
                      <span>PHASE // {item.step}</span>
                      {index < 4 ? (
                        <span className="text-white/60 group-hover:text-[#D4AF37]">Next →</span>
                      ) : (
                        <span className="text-[#D4AF37] font-bold">Done ✓</span>
                      )}
                    </div>
                  </motion.div>

                  {/* Vertical Connector on Mobile / Tablet */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex items-center justify-center -my-2 py-1">
                      <div className="w-[2px] h-6 bg-gradient-to-b from-[#D4AF37]/55 via-[#D4AF37]/35 to-[#D4AF37]/55 rounded-full" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
