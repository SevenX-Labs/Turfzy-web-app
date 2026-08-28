import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import PolicyRenderer from '../components/PolicyRenderer';
import { POLICY_CONTENT } from '../policyData';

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
  const content = POLICY_CONTENT[slug];

  if (!policy || !content) {
    notFound();
  }

  return (
    <div className="flex-1 min-h-[calc(100vh-80px)] bg-[#050804] py-24 px-6 relative overflow-hidden">
      {/* Ambient Deep Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-lime-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-[900px] mx-auto w-full flex flex-col relative z-10 pt-10">
        <div className="mb-12 border-b border-white/10 pb-10">
          <h1 className="text-4xl md:text-5xl font-clash font-extrabold text-white mb-4 tracking-tight">
            {policy.title}
          </h1>
          <p className="text-white/50 text-base">
            Please read our {policy.title.toLowerCase()} carefully. This document outlines important information regarding your use of Turfzy.
          </p>
        </div>
        
        {/* Render text directly */}
        <PolicyRenderer content={content} />
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(POLICY_MAP).map((slug) => ({
    slug: slug,
  }));
}
