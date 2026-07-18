import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyJoin from "@/components/WhyJoin";
import Domains from "@/components/Domains";
import Benefits from "@/components/Benefits";
import Eligibility from "@/components/Eligibility";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

function Divider() {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-center">
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
      <div className="absolute w-2.5 h-2.5 rotate-45 bg-[#D4AF37] border border-[#0B0B0B] shadow-[0_0_10px_rgba(212,175,55,0.65)]" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col selection:bg-[#D4AF37]/30 selection:text-white relative overflow-hidden">
      {/* Floating Glass Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        <Divider />

        {/* Why Join Section */}
        <WhyJoin />

        <Divider />

        {/* Internship Domains Section */}
        <Domains />

        <Divider />

        {/* Benefits & Perks Section */}
        <Benefits />

        <Divider />

        {/* Eligibility Criteria Section */}
        <Eligibility />

        <Divider />

        {/* Step-by-Step Application Process Section */}
        <Process />

        <Divider />

        {/* FAQ Accordion Section */}
        <FAQ />

        {/* Final Welcoming Call to Action Banner */}
        <CTA />
      </main>

      {/* Focused Luxury Footer */}
      <Footer />
    </div>
  );
}
