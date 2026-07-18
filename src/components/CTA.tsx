"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section id="apply" className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-[#141414] border border-[#D4AF37]/30 py-12 px-6 sm:py-16 sm:px-14 lg:py-24 lg:px-20 text-center overflow-hidden shadow-2xl shadow-black/60"
        >
          {/* Subtle Ambient Glow inside Card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#D4AF37]/20 via-[#D4AF37]/5 to-transparent rounded-full blur-[120px] pointer-events-none animate-subtle-glow" />

          {/* Top Sheen Line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B0B0B] border border-[#D4AF37]/35 text-[#D4AF37] text-xs font-mono uppercase tracking-widest mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Applications Open Now</span>
            </div>

            {/* Welcoming Headline */}
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
              Ready to Start Your Journey With{" "}
              <span className="bg-gradient-to-r from-white via-[#D4AF37] to-[#8C701B] bg-clip-text text-transparent">
                Motion Vault?
              </span>
            </h2>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg md:text-xl text-[#A0A0A0] leading-relaxed mb-10 font-sans max-w-2xl">
              Join our upcoming cohort across Web Development, Content Writing, and Digital Marketing. Take the next step in your professional career today.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <a
                href="#apply"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#0B0B0B] font-bold text-base sm:text-lg transition-all duration-300 shadow-lg shadow-[#D4AF37]/25 hover:shadow-[#D4AF37]/40 hover:-translate-y-0.5 active:translate-y-0 group"
              >
                <span>Apply via Registration Portal</span>
                <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="#domains"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1A1A1A] hover:bg-[#242424] text-white border border-[#D4AF37]/35 hover:border-[#D4AF37] font-semibold text-base sm:text-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore All Domains</span>
              </a>
            </div>

            {/* Supporting Note */}
            <div className="mt-8 text-xs font-mono text-[#A0A0A0]/80">
              Straightforward evaluation • Direct mentorship • Real deliverables
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
