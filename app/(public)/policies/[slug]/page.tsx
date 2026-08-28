import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

const POLICY_MAP: Record<string, { title: string; file: string }> = {
  'privacy-policy': { title: 'Privacy Policy', file: 'Turfzy_Privacy_Policy.pdf' },
  'terms-and-conditions': { title: 'Terms and Conditions', file: 'Turfzy_Terms_and_Conditions.pdf' },
  'cancellation-and-refund': { title: 'Cancellation and Refund Policy', file: 'Turfzy_Cancellation_and_Refund_Policy.pdf' },
  'community-guidelines': { title: 'Community Guidelines', file: 'Turfzy_Community_Guidelines.pdf' },
  'payments-policy': { title: 'Payments Policy', file: 'Turfzy_Payments_Policy.pdf' }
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

  if (!policy) {
    notFound();
  }

  return (
    <div className="flex-1 min-h-[calc(100vh-80px)] bg-[#050804] py-24 px-6 relative overflow-hidden">
      {/* Ambient Deep Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-lime-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1000px] mx-auto w-full h-full flex flex-col relative z-10 pt-10">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-clash font-extrabold text-white mb-4 tracking-tight">
            {policy.title}
          </h1>
          <p className="text-white/50 text-base max-w-2xl mx-auto">
            Please read our {policy.title.toLowerCase()} carefully. This document outlines important information regarding your use of Turfzy.
          </p>
        </div>
        
        <div className="flex-1 w-full h-[75vh] min-h-[600px] border border-white/10 rounded-2xl overflow-hidden bg-white/5 shadow-2xl relative">
          <iframe 
            src={`/policies/${policy.file}`} 
            className="w-full h-full absolute inset-0"
            title={policy.title}
          />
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
