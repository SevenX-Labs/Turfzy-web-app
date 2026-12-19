import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import DeleteAccountForm from './DeleteAccountForm';

export const metadata: Metadata = {
  title: 'Delete Your Account | Turfzy',
  description:
    'Delete your Turfzy account. Your account is deactivated immediately and permanently erased after 30 days. Sign in again within 30 days to restore it.',
};

const WHAT_HAPPENS = [
  'Your account is deactivated straight away and shown as deleted. You are signed out on every device.',
  'Your profile is hidden from other players, and any venues you list are removed from Turfzy.',
  'After 30 days, your profile and personal data are permanently erased.',
  'Changed your mind? Sign in to the Turfzy app within 30 days and choose Restore to get your account back.',
  'Payment and invoice records we must keep by law are retained as described in our Privacy Policy.',
  'Upcoming bookings are not cancelled automatically. Cancel them in the app first if you need a refund.',
];

export default function DeleteAccountPage() {
  return (
    <div className="flex-1 min-h-[calc(100vh-80px)] bg-[#050804] py-16 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-lime-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-[680px] mx-auto w-full flex flex-col relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/40 hover:text-lime-500 transition-colors duration-200 mb-8 self-start text-sm uppercase tracking-widest font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-10 border-b border-white/5 pb-8">
          <h1 className="text-4xl md:text-5xl font-clash font-extrabold text-white mb-4 tracking-tight">
            Delete your account
          </h1>
          <p className="text-white/50 text-base md:text-lg">
            You can delete your Turfzy player or turf owner account here. You can also do it from your
            profile settings in the Turfzy app.
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-white font-semibold text-lg mb-3">What happens when you delete</h2>
          <ul className="space-y-2">
            {WHAT_HAPPENS.map((item) => (
              <li key={item} className="flex gap-3 text-white/60 text-[15px] leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-500" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-white/40 text-sm mt-4">
            Read more in our{' '}
            <Link href="/policies/privacy-policy" className="text-lime-500 hover:underline">
              Privacy Policy
            </Link>
            . Questions? Email sahil@sevenxlabs.in.
          </p>
        </section>

        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl backdrop-blur-xl">
          <DeleteAccountForm />
        </div>
      </div>
    </div>
  );
}
