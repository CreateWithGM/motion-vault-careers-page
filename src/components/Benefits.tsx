"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Users,
  Cpu,
  HeartHandshake,
  FolderGit2,
  TrendingUp,
} from "lucide-react";

const benefitsList = [
  {
    icon: Code2,
    title: "Real-World Projects",
    description:
      "Work directly on live production software, interactive user interfaces, and core components across the Motion Vault ecosystem rather than isolated exercises.",
  },
  {
    icon: Users,
    title: "Structured Mentorship",
    description:
      "Receive ongoing, personalized guidance and constructive design/code reviews from experienced professionals dedicated to helping you master your discipline.",
  },
  {
    icon: Cpu,
    title: "Continuous Skill Development",
    description:
      "Gain practical, hands-on experience working with modern web toolchains, clean architectural principles, and advanced growth strategies.",
  },
  {
    icon: HeartHandshake,
    title: "Collaborative Environment",
    description:
      "Thrive in a supportive, open team culture where transparent communication, mutual respect, and active peer collaboration drive collective excellence.",
  },
  {
    icon: FolderGit2,
    title: "Portfolio Building",
    description:
      "Create high-impact, tangible deliverables and comprehensive case studies that you can proudly showcase across your professional resume and portfolio.",
  },
  {
    icon: TrendingUp,
    title: "Professional Growth",
    description:
      "Benefit from structured feedback loops and clear development milestones engineered to accelerate your transition from student or intern to industry professional.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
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
            Core Benefits
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Support For Your <span className="text-[#D4AF37]">Growth & Journey</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed font-sans"
          >
            We focus on authentic, high-value opportunities that empower you to learn, build, and grow alongside peers and mentors.
          </motion.p>
        </div>

        {/* 6 Grounded Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsList.map((benefit, index) => {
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
                {/* Subtle Sheen on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/0 group-hover:via-[#D4AF37] to-transparent transition-all duration-500" />

                <div>
                  {/* Icon Badge */}
                  <div className="w-12 h-12 rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-6 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0B] transition-all duration-300 shadow-sm">
                    <IconComponent className="w-6 h-6 stroke-[2]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-200">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed font-sans">
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom Number Indicator */}
                <div className="mt-8 pt-4 border-t border-[#D4AF37]/10 flex items-center justify-between text-xs font-mono text-[#A0A0A0]/70 group-hover:text-[#D4AF37] transition-colors">
                  <span>0{index + 1} // BENEFIT</span>
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]/40 group-hover:bg-[#D4AF37] transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
