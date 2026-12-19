'use client';

import React, { useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://turfsy.onrender.com';

type AccountType = 'user' | 'owner';
type Step = 'phone' | 'otp' | 'confirm' | 'done';

async function callApi<T>(path: string, init: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}/api/v3/auth/${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = Array.isArray(body?.message) ? body.message[0] : body?.message;
    throw new Error(msg || 'Something went wrong. Please try again.');
  }
  return body as T;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const inputClass =
  'w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-lime-500/60';
const primaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-full bg-lime-500 px-6 py-3 font-bold text-black transition hover:bg-lime-400 disabled:opacity-50 disabled:cursor-not-allowed';

export default function DeleteAccountForm() {
  const [step, setStep] = useState<Step>('phone');
  const [accountType, setAccountType] = useState<AccountType>('user');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmText, setConfirmText] = useState('');
  const [tokens, setTokens] = useState<{ accessToken: string; sessionToken: string } | null>(null);
  const [permanentDeletionAt, setPermanentDeletionAt] = useState<string | null>(null);
  const [alreadyDeleted, setAlreadyDeleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (fn: () => Promise<void>) => {
    setError(null);
    setLoading(true);
    try {
      await fn();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const sendOtp = () =>
    run(async () => {
      await callApi(`${accountType}/login`, {
        method: 'POST',
        body: JSON.stringify({ phone }),
      });
      setOtp('');
      setStep('otp');
    });

  const verifyOtp = () =>
    run(async () => {
      const res = await callApi<{
        accessToken: string;
        sessionToken?: string;
        pendingDeletion?: boolean;
        permanentDeletionAt?: string;
      }>(`${accountType}/verify-otp`, { method: 'POST', body: JSON.stringify({ phone, otp }) });
      if (res.pendingDeletion) {
        setAlreadyDeleted(true);
        setPermanentDeletionAt(res.permanentDeletionAt ?? null);
        setStep('done');
        return;
      }
      if (!res.sessionToken) {
        throw new Error('Account deletion is temporarily unavailable. Please email sahil@sevenxlabs.in.');
      }
      setTokens({ accessToken: res.accessToken, sessionToken: res.sessionToken });
      setStep('confirm');
    });

  const deleteAccount = () =>
    run(async () => {
      if (!tokens) return;
      const res = await callApi<{ permanentDeletionAt?: string }>('delete-account', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
        body: JSON.stringify({ sessionToken: tokens.sessionToken }),
      });
      setTokens(null);
      setPermanentDeletionAt(res.permanentDeletionAt ?? null);
      setStep('done');
    });

  if (step === 'done') {
    return (
      <div className="text-center py-4">
        <CheckCircle2 className="w-12 h-12 text-lime-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">
          {alreadyDeleted ? 'This account is already deleted' : 'Your account has been deleted'}
        </h2>
        <p className="text-white/60">
          {alreadyDeleted ? '' : 'You\u2019ve been signed out on every device.'}
          {permanentDeletionAt
            ? ` Your data will be permanently erased on ${formatDate(permanentDeletionAt)}.`
            : ' Your data will be permanently erased after 30 days.'}
        </p>
        <p className="text-white/40 text-sm mt-3">
          Changed your mind? Sign in to the Turfzy app with this number before then and choose Restore.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {error && (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      {step === 'phone' && (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            sendOtp();
          }}
        >
          <fieldset>
            <legend className="text-white/70 text-sm mb-2">Account type</legend>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  ['user', 'Player'],
                  ['owner', 'Turf owner'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={accountType === value}
                  onClick={() => setAccountType(value)}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    accountType === value
                      ? 'border-lime-500 bg-lime-500/10 text-lime-400'
                      : 'border-white/10 text-white/60 hover:border-white/30'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="flex flex-col gap-2">
            <span className="text-white/70 text-sm">Registered mobile number</span>
            <input
              className={inputClass}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              required
            />
          </label>

          <button type="submit" className={primaryBtn} disabled={loading || phone.length !== 10}>
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Send OTP
          </button>
        </form>
      )}

      {step === 'otp' && (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            verifyOtp();
          }}
        >
          <label className="flex flex-col gap-2">
            <span className="text-white/70 text-sm">Enter the 6-digit OTP sent to {phone}</span>
            <input
              className={`${inputClass} tracking-[0.5em] text-center text-lg`}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              required
            />
          </label>
          <button type="submit" className={primaryBtn} disabled={loading || otp.length !== 6}>
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Verify
          </button>
          <button
            type="button"
            className="text-sm text-white/40 hover:text-white/70"
            onClick={() => {
              setError(null);
              setStep('phone');
            }}
          >
            Use a different number
          </button>
        </form>
      )}

      {step === 'confirm' && (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            deleteAccount();
          }}
        >
          <p className="text-white/70">
            You&apos;re about to delete the Turfzy {accountType === 'owner' ? 'turf owner' : 'player'} account for{' '}
            <span className="text-white font-semibold">{phone}</span>. You&apos;ll be signed out everywhere, and
            the account will be permanently erased after 30 days unless you sign in to the app again before then.
          </p>
          <label className="flex flex-col gap-2">
            <span className="text-white/70 text-sm">
              Type <span className="font-mono text-white">DELETE</span> to confirm
            </span>
            <input
              className={inputClass}
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              autoComplete="off"
            />
          </label>
          <button
            type="submit"
            disabled={loading || confirmText.trim().toUpperCase() !== 'DELETE'}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Delete my account
          </button>
        </form>
      )}
    </div>
  );
}
