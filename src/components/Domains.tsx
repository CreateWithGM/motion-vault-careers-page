"use client";

import React from "react";
import { motion } from "framer-motion";
import { Terminal, FileText, Target, Layout, Cpu, Briefcase, ArrowUpRight } from "lucide-react";

const domains = [
  {
    icon: Terminal,
    title: "Web Development",
    tag: "Required Core Domain",
    description:
      "Build responsive web applications, interactive interfaces, and scalable backend endpoints using modern frameworks like Next.js, React, and TypeScript.",
    focus: [
      "Frontend & Backend Architecture",
      "API Integration & Performance",
      "Production-Grade Clean Code",
    ],
  },
  {
    icon: FileText,
    title: "Content Writing",
    tag: "Required Core Domain",
    description:
      "Craft clear technical documentation, engaging product copywriting, and compelling brand narratives that articulate complex technical concepts cleanly.",
    focus: [
      "Technical Documentation & Guides",
      "Product UX Copywriting",
      "Brand Narrative & Storytelling",
    ],
  },
  {
    icon: Target,
    title: "Digital Marketing",
    tag: "Required Core Domain",
    description:
      "Drive strategic growth, analytics exploration, and digital outreach to expand the visibility, reach, and engagement of Motion Vault products.",
    focus: [
      "Growth Strategy & Analytics",
      "Technical SEO & Outreach",
      "Community Engagement Campaigns",
    ],
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    tag: "Supporting Domain",
    description:
      "Design intuitive user interfaces, interactive wireframes, and reusable design system tokens matching our signature Black & Gold aesthetic.",
    focus: [
      "Figma Prototyping & User Flows",
      "Design Systems & Token Mastery",
      "Kinetic Micro-Animations",
    ],
  },
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    tag: "Supporting Domain",
    description:
      "Explore intelligent agent workflows, LLM integrations, and automated data pipelines that augment software productivity and user interactions.",
    focus: [
      "Agentic Coding & LLM Workflows",
      "Prompt Engineering & Evaluation",
      "AI-Driven Automation Systems",
    ],
  },
  {
    icon: Briefcase,
    title: "Product Strategy",
    tag: "Supporting Domain",
    description:
      "Analyze market requirements, define feature roadmaps, and collaborate closely with engineering and design to launch high-impact product updates.",
    focus: [
      "Product Roadmapping & Specs",
      "Cross-Functional Coordination",
      "User Feedback & Metrics Analysis",
    ],
  },
];

export default function Domains() {
  return (
    <section id="domains" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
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
            Internship Domains
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Find Your Path in the{" "}
            <span className="text-[#D4AF37]">Motion Vault Ecosystem</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed font-sans"
          >
            Explore our multidisciplinary domains where talented interns and developers contribute directly to real-world production software and digital experiences.
          </motion.p>
        </div>

        {/* 6 Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map((domain, index) => {
            const IconComponent = domain.icon;
            return (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl bg-[#141414] border border-[#D4AF37]/20 hover:border-[#D4AF37]/55 p-8 sm:p-9 transition-all duration-300 shadow-lg shadow-black/40 flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle Top Sheen on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/0 group-hover:via-[#D4AF37] to-transparent transition-all duration-500" />

                <div>
                  {/* Top Bar: Icon & Tag */}
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#0B0B0B] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0B] transition-all duration-300 shadow-sm">
                      <IconComponent className="w-7 h-7 stroke-[2]" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium border border-[#D4AF37]/25 bg-[#D4AF37]/5 text-[#D4AF37]">
                      {domain.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-200">
                    {domain.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed mb-6 font-sans">
                    {domain.description}
                  </p>

                  {/* Key Focus Points */}
                  <div className="space-y-2.5 pt-5 border-t border-[#D4AF37]/15">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]/80 block mb-2.5">
                      Key Responsibilities //
                    </span>
                    {domain.focus.map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#FFFFFF]/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="mt-8 pt-5 border-t border-[#D4AF37]/10 flex items-center justify-between text-xs font-mono text-[#A0A0A0] group-hover:text-[#D4AF37] transition-colors">
                  <span>DOMAIN 0{index + 1}</span>
                  <a
                    href="#apply"
                    className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#D4AF37] hover:underline"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
