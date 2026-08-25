"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { APP_URLS } from "../../constants";

const FEATURES = [
  "Live booking management",
  "Revenue & analytics dashboard",
  "WhatsApp booking links",
];

export default function OwnerHero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden bg-[#F7F9F4]">

      {/* ── Background Decorations ── */}
      <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-bl from-[#eaf5d3] via-transparent to-transparent pointer-events-none -z-0" />
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#7ED321]/8 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div
        className="absolute inset-0 pointer-events-none opacity-20 -z-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(126,211,33,0.22) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Content ── */}
          <div className="flex flex-col items-start">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#7ED321]/40 shadow-[0_2px_16px_rgba(126,211,33,0.15)] mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7ED321] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5da610]" />
              </span>
              <span className="text-xs font-bold text-[#111] tracking-tight">
                Now onboarding our first Partner Venues
              </span>
              <Sparkles size={13} className="text-[#5da610]" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-[64px] font-extrabold text-[#0f0f0f] font-clash tracking-tight leading-[1.06] mb-6"
            >
              Grow Your Turf<br />
              With <span className="text-[#7ED321]">Turfzy</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-lg text-[#555] font-medium leading-relaxed mb-8 max-w-[480px]"
            >
              Manage bookings, availability, customers and your turf business from one powerful platform.
            </motion.p>

            {/* Feature checklist */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="flex flex-col gap-2.5 mb-10"
            >
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm font-medium text-[#333]">
                  <CheckCircle2 size={17} className="text-[#7ED321] shrink-0" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
            >
              <a
                href="#onboarding-form"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("onboarding-form")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#7ED321] text-[#111] font-extrabold text-base shadow-[0_6px_24px_rgba(126,211,33,0.38)] hover:shadow-[0_10px_32px_rgba(126,211,33,0.5)] hover:bg-[#73c419] active:scale-[0.98] transition-all duration-200 group"
              >
                <span>Book a Demo</span>
                <ArrowUpRight size={18} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

          </div>

          {/* ── RIGHT: Real Dashboard Image ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative w-full flex items-center justify-center lg:justify-end"
          >
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-[#7ED321]/10 rounded-3xl blur-3xl scale-90 pointer-events-none" />

            {/* The actual laptop/dashboard image */}
            <div className="relative w-full max-w-[640px] lg:max-w-none">
              <img
                src="/owner-dashboard-mockup.png"
                alt="Turfzy Owner Dashboard Preview"
                draggable={false}
                className="w-full h-auto object-contain block rounded-xl"
                style={{ filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.16))" }}
              />
            </div>



          </motion.div>

        </div>
      </div>

    </section>
  );
}
