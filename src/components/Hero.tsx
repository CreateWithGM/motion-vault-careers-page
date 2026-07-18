"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Soft & Prominent Ambient Radial Gold Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] sm:w-[900px] sm:h-[900px] bg-gradient-to-tr from-[#D4AF37]/22 via-[#D4AF37]/8 to-transparent rounded-full blur-[140px] pointer-events-none animate-subtle-glow" />
      
      {/* Subtle Top Accent Border Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Top Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#141414] border border-[#D4AF37]/30 shadow-md shadow-black/30 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
          </span>
          <span className="text-xs sm:text-sm font-medium tracking-wide text-[#FFFFFF]/90">
            Applications Open • Join Motion Vault
          </span>
        </motion.div>

        {/* Headline with soft glow & larger impact */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="font-heading text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white leading-[1.08] mb-6 drop-shadow-[0_10px_35px_rgba(212,175,55,0.18)]"
        >
          Build Your Career With{" "}
          <span className="bg-gradient-to-r from-[#FFFFFF] via-[#D4AF37] to-[#8C701B] bg-clip-text text-transparent">
            Motion Vault
          </span>
        </motion.h1>

        {/* Supporting Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex items-center justify-center gap-3 text-xs sm:text-sm font-mono uppercase tracking-widest text-[#D4AF37] mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Learn. Build. Grow.</span>
          <span className="text-[#A0A0A0]">•</span>
          <span>Real Projects</span>
          <span className="text-[#A0A0A0]">•</span>
          <span>Professional Growth</span>
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="text-base sm:text-lg md:text-xl text-[#A0A0A0] max-w-2xl mx-auto leading-relaxed mb-10 font-sans"
        >
          Join a collaborative team where talented interns and engineers build real-world digital ecosystems. Grow your skills alongside industry professionals and make a genuine impact from day one.
        </motion.p>

        {/* Dual CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          {/* Primary CTA */}
          <a
            href="#apply"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#0B0B0B] font-bold text-base transition-all duration-300 shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/35 hover:-translate-y-0.5 active:translate-y-0 group"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 transition-transform duration-200" />
          </a>

          {/* Secondary CTA */}
          <a
            href="#domains"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#141414] hover:bg-[#1A1A1A] border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 text-white font-semibold text-base transition-all duration-300 shadow-md shadow-black/20 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Explore Internship Domains</span>
          </a>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 flex flex-col items-center gap-2 text-xs text-[#A0A0A0]"
        >
          <span>Discover the Motion Vault Advantage</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#D4AF37]" />
        </motion.div>
      </div>
    </section>
  );
}
