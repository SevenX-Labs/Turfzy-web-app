"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PhoneCall, CalendarX, AlertTriangle, HelpCircle, TrendingDown, UserCheck } from "lucide-react";
import { OWNER_PROBLEMS } from "../../constants";

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  PhoneCall,
  CalendarX,
  AlertTriangle,
  HelpCircle,
  TrendingDown,
  UserCheck,
};

const IMPACT_TAGS = [
  "High Communication Friction",
  "Wasted Operational Time",
  "Revenue & Reputation Risk",
  "Repetitive Support Burden",
  "Unreliable Financial Tracking",
  "Single Point of Failure",
];

export default function OwnerProblems() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#09090b] text-white relative overflow-hidden">
      
      {/* ── Ambient Background Lighting & Effects ── */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[350px] bg-rose-500/5 rounded-full blur-[140px] pointer-events-none -z-0" />
      
      {/* Grid Pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.15] -z-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-6 shadow-[0_2px_12px_rgba(239,68,68,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span className="text-xs font-bold text-red-400 tracking-wider uppercase">
              Operational Inefficiencies
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-clash tracking-tight leading-[1.12] mb-5">
            Still Managing Your Turf{" "}
            <span className="bg-gradient-to-r from-red-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              Manually?
            </span>
          </h2>

          <p className="text-gray-400 font-medium text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            Manual booking management leads to missed revenue, frustrated customers, and daily operational friction.
          </p>
        </motion.div>

        {/* ── 6 Problem Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {OWNER_PROBLEMS.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || AlertTriangle;
            const tag = IMPACT_TAGS[index] || "Operational Friction";
            const formattedIndex = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-white/[0.03] backdrop-blur-xl rounded-2xl p-7 border border-white/[0.08] hover:border-red-500/35 hover:bg-white/[0.05] shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_40px_rgba(239,68,68,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Number Watermark */}
                <div className="absolute top-6 right-6 font-mono text-xs font-bold text-white/15 group-hover:text-red-400/40 transition-colors">
                  {formattedIndex}
                </div>

                <div>
                  {/* Icon Box */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/15 via-rose-500/10 to-transparent border border-red-500/25 text-red-400 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-red-500/25 group-hover:border-red-500/40 transition-all duration-300 shadow-[0_4px_16px_rgba(239,68,68,0.15)]">
                    <Icon size={22} strokeWidth={2.2} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-extrabold font-clash text-white mb-3 tracking-tight leading-snug group-hover:text-red-100 transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Footer Tag */}
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-red-400/90 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full">
                    <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
                    <span>{tag}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
