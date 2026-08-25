"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Building2, ArrowRight, CheckCircle2 } from "lucide-react";

export default function OwnerBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  return (
    <section ref={containerRef} className="py-14 md:py-20 bg-[#FAFBF8] border-b border-black/[0.06] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="bg-[#151518] rounded-3xl p-8 sm:p-10 border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.12)] relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          {/* Subtle green glow accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#7ED321]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Left Text Content */}
          <div className="max-w-xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#7ED321] text-xs font-bold mb-4">
              <Building2 size={14} />
              <span>FOR VENUE OPERATORS & OWNERS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold font-clash text-white tracking-tight leading-tight">
              Own a Turf?
            </h2>

            <p className="text-gray-300 font-medium text-base sm:text-lg mt-3 leading-relaxed">
              Manage bookings, availability and customers with Turfzy.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-5 text-xs text-gray-400 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#7ED321]" />
                <span>Zero Double Bookings</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#7ED321]" />
                <span>Automated Slot Schedule</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#7ED321]" />
                <span>Direct Bank Settlements</span>
              </div>
            </div>
          </div>

          {/* Right Action CTA Button */}
          <div className="w-full md:w-auto relative z-10">
            <Link
              href="/for-owners"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 bg-[#7ED321] hover:bg-[#8ee42f] text-black font-extrabold text-base px-8 py-4 rounded-full shadow-[0_4px_24px_rgba(126,211,33,0.3)] hover:shadow-[0_6px_32px_rgba(126,211,33,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <span>Partner With Turfzy</span>
              <ArrowRight size={18} />
            </Link>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
