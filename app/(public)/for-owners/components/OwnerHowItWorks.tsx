"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, Settings, Rocket, ArrowRight } from "lucide-react";
import { OWNER_HOW_IT_WORKS } from "../../constants";

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  FileText,
  Settings,
  Rocket,
};

export default function OwnerHowItWorks() {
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
    <section ref={containerRef} className="py-20 md:py-28 bg-[#FAFBF8] border-b border-black/[0.06] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#7ED321]/15 border border-[#7ED321]/30 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7ED321]" />
            <span className="text-[11px] font-extrabold text-[#5da610] tracking-widest uppercase">
              SIMPLE ONBOARDING PROCESS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] font-clash tracking-tight leading-[1.12]">
            Get Your Turf Live in <span className="text-[#7ED321]">3 Simple Steps</span>
          </h2>

          <p className="text-[#555555] font-medium text-base sm:text-lg mt-4 leading-relaxed">
            Our team handles the setup so you can start accepting online bookings without hassle.
          </p>
        </motion.div>

        {/* 3 Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-[70px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-[#7ED321]/20 via-[#7ED321] to-[#7ED321]/20 z-0" />

          {OWNER_HOW_IT_WORKS.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || FileText;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white rounded-3xl p-7 border border-black/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative z-10 flex flex-col justify-between hover:shadow-[0_16px_40px_rgba(126,211,33,0.15)] hover:border-[#7ED321] transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="text-3xl font-black font-clash text-[#7ED321]">
                      {item.step}
                    </span>

                    <div className="w-12 h-12 rounded-2xl bg-[#7ED321]/15 text-[#5da610] border border-[#7ED321]/30 flex items-center justify-center group-hover:bg-[#7ED321] group-hover:text-black transition-all duration-300">
                      <Icon size={22} strokeWidth={2.2} />
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold font-clash text-[#111111] mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[#555555] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-black/[0.06] text-xs font-bold text-[#5da610] flex items-center gap-1">
                  <span>Step {index + 1} of 3</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button Below Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-14 text-center"
        >
          <a
            href="#onboarding-form"
            onClick={scrollToForm}
            className="inline-flex items-center justify-center gap-2 bg-[#7ED321] hover:bg-[#8ee42f] text-black font-extrabold text-base px-9 py-4 rounded-full shadow-[0_4px_24px_rgba(126,211,33,0.35)] hover:shadow-[0_6px_32px_rgba(126,211,33,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <span>Become a Turfzy Partner</span>
            <ArrowRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
