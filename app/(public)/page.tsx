import React from "react";

import Hero             from "./components/Hero";
import About            from "./components/About";
import HowItWorks       from "./components/HowItWorks";
import WhyChoose        from "./components/WhyChoose";
import Features         from "./components/Features";
import DownloadApp      from "./components/DownloadApp";
import OwnerBanner      from "./components/OwnerBanner";

import FAQ              from "./components/FAQ";
import CTA              from "./components/CTA";
import Turfzy3DExperience from "./components/3d/Turfzy3DExperience";

/**
 * Turfzy Landing Page
 * Redesigned for SaaS clean aesthetic.
 */
export default function LandingPage() {
  return (
    <>
      <Turfzy3DExperience />
      <Hero />
      <About />
      <HowItWorks />
      <WhyChoose />
      <Features />
      <DownloadApp />
      <OwnerBanner />

      <FAQ />
      <CTA />
    </>
  );
}

