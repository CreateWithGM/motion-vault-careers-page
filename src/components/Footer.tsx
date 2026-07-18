"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

const sectionLinks = [
  { name: "Why Join Us", href: "#why-join" },
  { name: "Internship Domains", href: "#domains" },
  { name: "Core Benefits", href: "#benefits" },
  { name: "Eligibility Criteria", href: "#eligibility" },
  { name: "Application Process", href: "#process" },
  { name: "FAQ", href: "#faq" },
  { name: "Apply Now", href: "#apply" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-[#D4AF37]/20 pt-16 pb-12 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#D4AF37]/15">
          {/* Brand Column */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <a href="#" className="inline-flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C701B] p-[1px] shadow-sm">
                  <div className="w-full h-full bg-[#0B0B0B] rounded-[7px] flex items-center justify-center">
                    <span className="font-heading font-bold text-sm tracking-tighter text-[#D4AF37]">
                      MV
                    </span>
                  </div>
                </div>
                <span className="font-heading font-bold tracking-wider text-lg text-white">
                  MOTION <span className="text-[#D4AF37]">VAULT</span>
                </span>
              </a>

              <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed max-w-md font-sans mb-6">
                Build real-world digital ecosystems, develop your professional portfolio alongside industry mentors, and accelerate your career velocity.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D4AF37]/80 bg-[#141414] border border-[#D4AF37]/25 px-3.5 py-1.5 rounded-full w-fit">
              <span>Part of the Standalone Motion Vault Digital Ecosystem</span>
            </div>
          </div>

          {/* Navigation Column 1: Core Sections */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-5">
              Explore Careers
            </h3>
            <ul className="space-y-3 font-sans text-sm">
              {sectionLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#A0A0A0] hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column 2: Application Flow */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-5">
              Application Roadmap
            </h3>
            <ul className="space-y-3 font-sans text-sm">
              {sectionLinks.slice(4).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#A0A0A0] hover:text-[#D4AF37] transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span>{link.name}</span>
                    {link.name === "Apply Now" && <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A0A0A0]/70">
          <div>© 2026 Motion Vault. All rights reserved.</div>
          <div>Careers & Internship Experience • Built with precision and purpose</div>
        </div>
      </div>
    </footer>
  );
}
