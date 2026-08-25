"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { FOUNDING_PARTNER_BENEFITS } from "../../constants";

export default function FoundingPartnerSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  const scrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("onboarding-form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={containerRef} className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#7ED321]/15 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Card Wrapper with Green Accent Border */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-b from-[#1c1c20] to-[#141416] rounded-3xl p-8 sm:p-12 border border-[#7ED321]/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
          {/* Top Green Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#7ED321] to-transparent" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            
            {/* Left Content */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7ED321]/15 border border-[#7ED321]/30 text-[#7ED321] text-xs font-bold mb-6">
                <Sparkles size={15} />
                <span>EXCLUSIVE LAUNCH PROGRAM</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-clash text-white tracking-tight leading-[1.1]">
                Become a <span className="text-[#7ED321]">Founding Turf Partner</span>
              </h2>

              <p className="text-gray-300 font-medium text-base sm:text-lg mt-5 leading-relaxed">
                Join the first group of venues launching with Turfzy. Get assisted onboarding, direct support and introductory launch benefits while Turfzy grows with your business.
              </p>

              <div className="mt-8">
                <a
                  href="#onboarding-form"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center gap-2 bg-[#7ED321] hover:bg-[#8ee42f] text-black font-extrabold text-base px-8 py-4 rounded-full shadow-[0_4px_24px_rgba(126,211,33,0.35)] hover:shadow-[0_6px_32px_rgba(126,211,33,0.5)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Join as a Founding Partner</span>
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>

            {/* Right Benefits List */}
            <div className="w-full lg:w-auto flex-1 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-7">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-400 mb-5 pb-3 border-b border-white/10">
                Founding Partner Benefits
              </h3>

              <div className="flex flex-col gap-4">
                {FOUNDING_PARTNER_BENEFITS.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#7ED321]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={13} className="text-[#7ED321]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white font-clash leading-snug">
                        {benefit.title}
                      </div>
                      <div className="text-xs text-gray-400 leading-relaxed mt-0.5">
                        {benefit.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
