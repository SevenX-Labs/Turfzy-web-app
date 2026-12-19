import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PolicyRenderer from '../components/PolicyRenderer';
import { POLICY_CONTENT } from '../policyData';

const POLICY_MAP: Record<string, { title: string; file: string; lastUpdated: string }> = {
  'privacy-policy': { title: 'Privacy Policy', file: 'Turfzy_Privacy_Policy.pdf', lastUpdated: 'December 19, 2026' },
  'terms-and-conditions': { title: 'Terms and Conditions', file: 'Turfzy_Terms_and_Conditions.pdf', lastUpdated: 'December 19, 2026' },
  'cancellation-and-refund': { title: 'Cancellation and Refund Policy', file: 'Turfzy_Cancellation_and_Refund_Policy.pdf', lastUpdated: 'December 19, 2026' },
  'community-guidelines': { title: 'Community Guidelines', file: 'Turfzy_Community_Guidelines.pdf', lastUpdated: 'December 19, 2026' },
  'payments-policy': { title: 'Payments Policy', file: 'Turfzy_Payments_Policy.pdf', lastUpdated: 'December 19, 2026' }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICY_MAP[slug];
  if (!policy) return {};
  
  return {
    title: `${policy.title} | Turfzy`,
    description: `Review the ${policy.title} for Turfzy.`,
  };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = POLICY_MAP[slug];
  const content = POLICY_CONTENT[slug];

  if (!policy || !content) {
    notFound();
  }

  return (
    <div className="flex-1 min-h-[calc(100vh-80px)] bg-[#050804] py-16 px-6 relative overflow-hidden">
      {/* Ambient Deep Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-lime-500/10 blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-[850px] mx-auto w-full flex flex-col relative z-10">
        
        {/* Back Button */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-lime-500 transition-colors duration-200 mb-8 self-start text-sm uppercase tracking-widest font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header Section */}
        <div className="mb-12 border-b border-white/5 pb-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-clash font-extrabold text-white mb-4 tracking-tight">
            {policy.title}
          </h1>
          <p className="text-white/50 text-base md:text-lg">
            Please read our {policy.title.toLowerCase()} carefully. This document outlines important information regarding your use of Turfzy.
          </p>
          <p className="text-white/30 text-sm mt-4 uppercase tracking-widest font-semibold">
            Last updated: {policy.lastUpdated}
          </p>
        </div>
        
        {/* Document Content Card */}
        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-xl">
          <PolicyRenderer content={content} />
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(POLICY_MAP).map((slug) => ({
    slug: slug,
  }));
}
