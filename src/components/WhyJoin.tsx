"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Users,
  Cpu,
  HeartHandshake,
  FolderCheck,
  TrendingUp,
} from "lucide-react";

const benefits = [
  {
    icon: Code2,
    title: "Real-World Projects",
    description:
      "Work on production-grade systems and live client deliverables instead of isolated practice exercises or theoretical demos.",
  },
  {
    icon: Users,
    title: "Industry Mentorship",
    description:
      "Receive direct, ongoing guidance and structured code reviews from experienced engineers and designers committed to your professional growth.",
  },
  {
    icon: Cpu,
    title: "Continuous Skill Development",
    description:
      "Gain hands-on experience working with modern web frameworks, clean architecture principles, and industry-standard toolchains.",
  },
  {
    icon: HeartHandshake,
    title: "Collaborative Team Culture",
    description:
      "Thrive in a supportive, feedback-driven environment where every team member's perspective is valued and open collaboration is encouraged.",
  },
  {
    icon: FolderCheck,
    title: "Portfolio Building",
    description:
      "Create high-quality, tangible digital products that you can proudly showcase to future employers throughout your professional journey.",
  },
  {
    icon: TrendingUp,
    title: "Clear Career Growth",
    description:
      "Benefit from structured feedback loops and clear milestones designed to help you transition from internship opportunities into senior roles.",
  },
];

export default function WhyJoin() {
  return (
    <section id="why-join" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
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
            Why Motion Vault
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Where Your Potential Meets{" "}
            <span className="text-[#D4AF37]">Real-World Impact</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed font-sans"
          >
            We believe the best way to master your craft is by building meaningful software alongside experienced professionals. Here is what sets the Motion Vault experience apart.
          </motion.p>
        </div>

        {/* 6 Realistic Benefit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl bg-[#141414] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 p-8 transition-all duration-300 shadow-lg shadow-black/40 flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle Top Accent Sheen on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/0 group-hover:via-[#D4AF37] to-transparent transition-all duration-500" />

                <div>
                  {/* Icon Badge */}
                  <div className="w-12 h-12 rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-6 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0B] transition-all duration-300 shadow-sm">
                    <IconComponent className="w-6 h-6 stroke-[2]" />
                  </div>

                  {/* Card Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-200">
                    {benefit.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed font-sans">
                    {benefit.description}
                  </p>
                </div>

                {/* Subtle Bottom Accent Indicator */}
                <div className="mt-8 pt-4 border-t border-[#D4AF37]/10 flex items-center justify-between text-xs font-mono text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors">
                  <span>0{index + 1} // BENEFIT</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold uppercase tracking-wider">
                    Explore →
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
