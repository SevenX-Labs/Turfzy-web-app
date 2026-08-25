"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function OwnerFinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("onboarding-form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-white border-t border-gray-100" id="final-cta">
      <div className="max-w-[1200px] mx-auto px-6 relative" ref={ref}>

        {/* Background Subtle Pattern */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-50 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 bg-[#111111] rounded-[40px] overflow-hidden"
        >
          {/* Green accent line top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7ED321] via-emerald-500 to-[#7ED321]" />

          <div className="px-6 py-20 md:py-24 flex flex-col items-center justify-center text-center relative z-10">

            {/* Text Content */}
            <div className="max-w-3xl flex flex-col items-center justify-center gap-6">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white font-clash tracking-tight leading-[1.1]">
                Ready to Make Your Turf <span className="text-[#7ED321]">Easier to Manage?</span>
              </h2>

              <p className="text-lg md:text-xl text-gray-300 font-medium max-w-xl leading-relaxed">
                Join Turfzy and give your customers a simpler way to book.
              </p>

              <div className="flex items-center justify-center gap-4 mt-4">
                <a
                  href="#onboarding-form"
                  onClick={scrollToForm}
                  className="w-full sm:w-auto bg-[#7ED321] hover:bg-[#8ee42f] text-black font-extrabold text-[15px] px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(126,211,33,0.3)] cursor-pointer"
                >
                  <span>Become a Turfzy Partner</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
