"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe,
  CalendarDays,
  PhoneIncoming,
  ListOrdered,
  BarChart3,
  Users,
  Link2,
  CheckCircle2,
} from "lucide-react";
import { OWNER_SOLUTIONS } from "../../constants";

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Globe,
  CalendarDays,
  PhoneIncoming,
  ListOrdered,
  BarChart3,
  Users,
  Link2,
};

export default function OwnerSolutions() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  return (
    <section ref={containerRef} className="py-20 md:py-28 bg-[#FAFBF8] border-b border-black/[0.06] relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-[#7ED321]/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#7ED321]/15 border border-[#7ED321]/30 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7ED321]" />
            <span className="text-[11px] font-extrabold text-[#5da610] tracking-widest uppercase">
              THE TURFZY SOLUTION
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] font-clash tracking-tight leading-[1.12]">
            Everything You Need to <span className="text-[#7ED321]">Manage Your Turf</span>
          </h2>

          <p className="text-[#555555] font-medium text-base sm:text-lg mt-4 leading-relaxed">
            One powerful SaaS platform designed specifically for sports venue managers and turf owners.
          </p>
        </motion.div>

        {/* Feature Cards Grid (7 Feature Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OWNER_SOLUTIONS.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || CheckCircle2;
            const isFeatured = index === 6; // Highlight Digital Booking Link card

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`rounded-2xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between group ${
                  isFeatured
                    ? "bg-[#151518] text-white border-white/10 hover:border-[#7ED321]/60 lg:col-span-3 lg:flex-row lg:items-center"
                    : "bg-white text-[#111111] border-black/[0.08] hover:border-[#7ED321] hover:shadow-[0_12px_36px_rgba(126,211,33,0.12)]"
                }`}
              >
                <div className={isFeatured ? "lg:max-w-xl" : ""}>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                        isFeatured
                          ? "bg-[#7ED321] text-black border-[#7ED321]"
                          : "bg-[#7ED321]/15 text-[#5da610] border-[#7ED321]/30 group-hover:bg-[#7ED321] group-hover:text-black"
                      } transition-all duration-300`}
                    >
                      <Icon size={22} strokeWidth={2.2} />
                    </div>

                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border ${
                        isFeatured
                          ? "bg-white/10 border-white/20 text-[#7ED321]"
                          : "bg-gray-100 border-black/5 text-[#5da610]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-extrabold font-clash mb-2 leading-snug ${
                      isFeatured ? "text-white text-2xl" : "text-[#111111]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isFeatured ? "text-gray-300 text-base" : "text-[#555555]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {isFeatured && (
                  <div className="mt-6 lg:mt-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10 flex items-center gap-3">
                    <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl font-mono text-xs text-[#7ED321] flex items-center gap-2">
                      <Link2 size={14} />
                      <span>turfzy.in/venue/your-turf</span>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
