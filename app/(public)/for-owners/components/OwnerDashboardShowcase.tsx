"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Calendar,
  Clock,
  TrendingUp,
  Users,
  Settings,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Filter,
} from "lucide-react";
import { OWNER_DASHBOARD_SHOWCASE } from "../../constants";

const DASHBOARD_TABS = [
  { id: "bookings", label: "Today's Bookings", icon: Calendar },
  { id: "slots", label: "Available Slots", icon: Clock },
  { id: "revenue", label: "Revenue", icon: TrendingUp },
  { id: "customers", label: "Customer Info", icon: Users },
  { id: "settings", label: "Turf Settings", icon: Settings },
];

export default function OwnerDashboardShowcase() {
  const [activeTab, setActiveTab] = useState("bookings");
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  const activeShowcase = OWNER_DASHBOARD_SHOWCASE.find((item) => item.id === activeTab) || OWNER_DASHBOARD_SHOWCASE[0];

  return (
    <section ref={containerRef} className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#7ED321]/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#7ED321]/10 border border-[#7ED321]/20 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7ED321]" />
            <span className="text-[11px] font-extrabold text-[#7ED321] tracking-widest uppercase">
              PRODUCT SHOWCASE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-clash tracking-tight leading-[1.12]">
            Your Turf. <span className="text-[#7ED321]">One Dashboard.</span>
          </h2>

          <p className="text-gray-400 font-medium text-base sm:text-lg mt-4 leading-relaxed">
            All your daily operations, slot scheduling, revenue records, and customer details unified in a single clean interface.
          </p>
        </motion.div>

        {/* Interactive Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {DASHBOARD_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#7ED321] text-black shadow-[0_0_20px_rgba(126,211,33,0.3)] scale-[1.02]"
                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5"
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dashboard Visual Frame */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-[#18181b] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        >
          {/* Top Frame Control Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
            <div>
              <span className="text-xs font-bold text-[#7ED321] uppercase tracking-wider block mb-1">
                FEATURE HIGHLIGHT
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-clash text-white">
                {activeShowcase.title}
              </h3>
              <p className="text-sm text-gray-400 font-medium mt-1">
                {activeShowcase.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Sync
              </span>
            </div>
          </div>

          {/* Metric Highlights Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {activeShowcase.metrics.map((m) => (
              <div
                key={m.label}
                className={`p-4 sm:p-5 rounded-2xl border ${
                  m.highlight
                    ? "bg-[#7ED321]/10 border-[#7ED321]/40"
                    : "bg-white/5 border-white/5"
                }`}
              >
                <div className="text-xs text-gray-400 font-medium mb-1">{m.label}</div>
                <div
                  className={`text-2xl font-extrabold font-clash ${
                    m.highlight ? "text-[#7ED321]" : "text-white"
                  }`}
                >
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Actual Dashboard UI Frame */}
          <div className="relative w-full max-w-5xl mx-auto flex justify-center">
            <img
              src="/dashboard-preview.png"
              alt="Turfzy Owner Dashboard Screen"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="w-full h-auto object-contain block drop-shadow-2xl"
            />
            
            {/* Interactive Overlay Mock Badge */}
            <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-xs text-gray-300 font-medium hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Demo View
            </div>
          </div>

        </motion.div>

        {/* Feature List Tags */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mt-8">
          {[
            "Today's Bookings",
            "Available Slots",
            "Revenue Payouts",
            "Booking History",
            "Turf Settings",
            "Customer CRM",
          ].map((item) => (
            <div
              key={item}
              className="bg-white/5 border border-white/5 rounded-xl px-3 py-2.5 text-center text-xs font-semibold text-gray-300 flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 size={13} className="text-[#7ED321] shrink-0" />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
