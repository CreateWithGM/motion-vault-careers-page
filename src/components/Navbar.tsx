"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Why Join", href: "#why-join" },
  { name: "Domains", href: "#domains" },
  { name: "Benefits", href: "#benefits" },
  { name: "Eligibility", href: "#eligibility" },
  { name: "Process", href: "#process" },
  { name: "FAQ", href: "#faq" },
  { name: "Apply", href: "#apply" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0B0B]/85 backdrop-blur-md border-b border-[#D4AF37]/15 py-3.5 shadow-lg shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo & Careers Badge */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#8C701B] p-[1px] shadow-sm group-hover:shadow-[#D4AF37]/20 transition-all duration-300">
              <div className="w-full h-full bg-[#0B0B0B] rounded-[7px] flex items-center justify-center">
                <span className="font-heading font-bold text-sm tracking-tighter text-[#D4AF37]">
                  MV
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-heading font-bold tracking-wider text-base sm:text-lg text-white">
                MOTION <span className="text-[#D4AF37]">VAULT</span>
              </span>
              <span className="border border-[#D4AF37]/40 bg-[#D4AF37]/5 text-[#D4AF37] text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-mono tracking-widest uppercase font-medium">
                Careers
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#A0A0A0] hover:text-[#FFFFFF] transition-colors duration-200 relative py-1 focus:outline-none focus-visible:text-[#D4AF37]"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#0B0B0B] font-semibold text-sm transition-all duration-300 shadow-sm hover:shadow-[#D4AF37]/25 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#141414] border border-[#D4AF37]/20 text-[#A0A0A0] hover:text-[#D4AF37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 px-4 pt-3 pb-6 mt-3"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#A0A0A0] hover:text-white hover:bg-[#141414] transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#D4AF37]/15">
                <a
                  href="#apply"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#0B0B0B] font-semibold text-sm transition-all duration-300 shadow-sm"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
