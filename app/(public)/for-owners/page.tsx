import React from "react";
import type { Metadata } from "next";

import OwnerHero from "./components/OwnerHero";
import OwnerProblems from "./components/OwnerProblems";
import OwnerSolutions from "./components/OwnerSolutions";
import OwnerDashboardShowcase from "./components/OwnerDashboardShowcase";
import OwnerHowItWorks from "./components/OwnerHowItWorks";
import FoundingPartnerSection from "./components/FoundingPartnerSection";
import OwnerOnboardingForm from "./components/OwnerOnboardingForm";
import OwnerFAQ from "./components/OwnerFAQ";
import OwnerFinalCTA from "./components/OwnerFinalCTA";

export const metadata: Metadata = {
  title: "Turfzy for Owners — Grow Your Turf Business & Manage Online Bookings",
  description:
    "Manage bookings, availability, customers, and revenue for your turf from one simple platform. Become a Turfzy Partner today.",
};

export default function ForOwnersPage() {
  return (
    <>
      <OwnerHero />
      <OwnerProblems />
      <OwnerSolutions />
      <OwnerDashboardShowcase />
      <OwnerHowItWorks />
      <FoundingPartnerSection />
      <OwnerOnboardingForm />
      <OwnerFAQ />
      <OwnerFinalCTA />
    </>
  );
}
