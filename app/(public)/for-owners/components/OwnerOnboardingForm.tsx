"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Send, Building2, Phone, Mail, MapPin, Trophy, ShieldCheck } from "lucide-react";

const SPORTS_OPTIONS = ["Football", "Box Cricket", "Badminton", "Tennis", "Basketball", "Multisport Arena"];

export default function OwnerOnboardingForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });

  const [formData, setFormData] = useState({
    ownerName: "",
    turfName: "",
    phone: "",
    whatsapp: "",
    email: "",
    city: "",
    location: "",
    sports: [] as string[],
    courtCount: "1",
    bookingMethod: "WhatsApp & Phone Calls",
    website: "",
    additionalInfo: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSportToggle = (sport: string) => {
    setFormData((prev) => {
      const exists = prev.sports.includes(sport);
      if (exists) {
        return { ...prev, sports: prev.sports.filter((s) => s !== sport) };
      } else {
        return { ...prev, sports: [...prev.sports, sport] };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.ownerName.trim() || !formData.turfName.trim() || !formData.phone.trim() || !formData.city.trim()) {
      setErrorMsg("Please fill in all required fields (Owner Name, Turf Name, Phone Number, and City).");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request.");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="onboarding-form" ref={containerRef} className="py-20 md:py-28 bg-[#FAFBF8] border-b border-black/[0.06] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-[#7ED321]/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#7ED321]/15 border border-[#7ED321]/30 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7ED321]" />
            <span className="text-[11px] font-extrabold text-[#5da610] tracking-widest uppercase">
              OWNER ONBOARDING
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] font-clash tracking-tight leading-[1.12]">
            Let&apos;s Get Your Turf on <span className="text-[#7ED321]">Turfzy</span>
          </h2>

          <p className="text-[#555555] font-medium text-base sm:text-lg mt-4 leading-relaxed">
            Fill out your venue details below. The Turfzy team will reach out directly to set up your Turfzy demo.
          </p>
        </motion.div>

        {/* Form Container Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-black/[0.08] shadow-[0_16px_48px_rgba(0,0,0,0.06)]"
        >
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 px-4 text-center flex flex-col items-center justify-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#7ED321]/20 border border-[#7ED321] text-[#5da610] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(126,211,33,0.3)]">
                <CheckCircle2 size={44} strokeWidth={2.2} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-clash text-[#111111] mb-4">
                Request Received!
              </h3>

              <p className="text-[#555555] font-medium text-base sm:text-lg max-w-lg leading-relaxed mb-8">
                Thanks! Your request has been received. We&apos;ll contact you shortly to set up your Turfzy demo.
              </p>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    ownerName: "",
                    turfName: "",
                    phone: "",
                    whatsapp: "",
                    email: "",
                    city: "",
                    location: "",
                    sports: [],
                    courtCount: "1",
                    bookingMethod: "WhatsApp & Phone Calls",
                    website: "",
                    additionalInfo: "",
                  });
                }}
                className="bg-gray-100 hover:bg-gray-200 text-[#111111] font-bold text-sm px-6 py-3 rounded-full transition-colors"
              >
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Grid 1: Owner Name & Turf Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    Owner Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.ownerName}
                    onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    Turf / Venue Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Champions Sports Arena"
                    value={formData.turfName}
                    onChange={(e) => setFormData({ ...formData, turfName: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  />
                </div>
              </div>

              {/* Grid 2: Phone & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Same as phone or separate number"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  />
                </div>
              </div>

              {/* Grid 3: Email & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="owner@yourturf.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai, Pune, Bengaluru"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  />
                </div>
              </div>

              {/* Turf Location */}
              <div>
                <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                  Turf Area / Full Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. Andheri West, Near Metro Station"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                />
              </div>

              {/* Sports Available Checkboxes */}
              <div>
                <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                  Sports Available
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SPORTS_OPTIONS.map((sport) => {
                    const checked = formData.sports.includes(sport);
                    return (
                      <button
                        type="button"
                        key={sport}
                        onClick={() => handleSportToggle(sport)}
                        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all border text-left cursor-pointer ${
                          checked
                            ? "bg-[#7ED321]/15 border-[#7ED321] text-[#5da610]"
                            : "bg-gray-50 border-black/10 text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            checked ? "bg-[#7ED321] border-[#7ED321] text-black" : "border-gray-400 bg-white"
                          }`}
                        >
                          {checked && <CheckCircle2 size={12} strokeWidth={3} />}
                        </div>
                        <span>{sport}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grid 4: Number of Courts & Booking Method */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    Number of Turfs / Courts
                  </label>
                  <select
                    value={formData.courtCount}
                    onChange={(e) => setFormData({ ...formData, courtCount: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  >
                    <option value="1">1 Turf / Court</option>
                    <option value="2">2 Turfs / Courts</option>
                    <option value="3">3 Turfs / Courts</option>
                    <option value="4+">4+ Turfs / Multi-sport Facility</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                    Current Booking Method
                  </label>
                  <select
                    value={formData.bookingMethod}
                    onChange={(e) => setFormData({ ...formData, bookingMethod: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                  >
                    <option value="WhatsApp & Phone Calls">WhatsApp & Phone Calls</option>
                    <option value="Paper Logbook / Register">Paper Logbook / Register</option>
                    <option value="Excel / Spreadsheets">Excel / Spreadsheets</option>
                    <option value="Other Software">Other Software</option>
                    <option value="None / New Venue">None / New Venue</option>
                  </select>
                </div>
              </div>

              {/* Instagram / Website */}
              <div>
                <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                  Instagram Handle / Website (Optional)
                </label>
                <input
                  type="text"
                  placeholder="@yourturfinstagram or www.yourturf.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium"
                />
              </div>

              {/* Additional Info */}
              <div>
                <label className="block text-xs font-extrabold text-[#111111] uppercase tracking-wider mb-2">
                  Additional Information
                </label>
                <textarea
                  rows={3}
                  placeholder="Any specific questions, pricing structure, or custom details you'd like to share..."
                  value={formData.additionalInfo}
                  onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-black/10 text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#7ED321] focus:bg-white transition-all text-sm font-medium resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full bg-[#7ED321] hover:bg-[#8ee42f] text-black font-extrabold text-base py-4 rounded-full shadow-[0_4px_24px_rgba(126,211,33,0.35)] hover:shadow-[0_6px_32px_rgba(126,211,33,0.5)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? "Submitting Request..." : "Request a Turfzy Demo"}</span>
                <Send size={18} />
              </button>

              <div className="text-center text-xs text-gray-500 font-medium flex items-center justify-center gap-1.5 mt-1">
                <ShieldCheck size={14} className="text-[#5da610]" />
                <span>Your information is safe with Turfzy. No spam guaranteed.</span>
              </div>

            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}
