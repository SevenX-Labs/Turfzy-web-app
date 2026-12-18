import Link from "next/link";
import type { Metadata } from "next";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://turfsy.onrender.com";
const CUSTOMER_WEB_BASE =
  process.env.NEXT_PUBLIC_CUSTOMER_APP_URL ||
  process.env.NEXT_PUBLIC_CUSTOMER_WEB_URL ||
  "https://turfzy-customer.vercel.app";

interface VenuePageProps {
  params: Promise<{ turfId: string }>;
  searchParams: Promise<{ src?: string; date?: string }>;
}

async function fetchVenuePreview(turfId: string, date: string) {
  try {
    const [turfRes, availRes] = await Promise.all([
      fetch(`${API_BASE}/api/v3/turfs/${encodeURIComponent(turfId)}`, {
        next: { revalidate: 30 },
      }),
      fetch(
        `${API_BASE}/api/v3/booking/public/availability/${encodeURIComponent(
          turfId
        )}?date=${encodeURIComponent(date)}`,
        { cache: "no-store" }
      ),
    ]);

    const turfJson = turfRes.ok ? await turfRes.json() : null;
    const availJson = availRes.ok ? await availRes.json() : null;

    const turf = turfJson?.data || (turfJson?.id ? turfJson : null);
    const availability = availJson?.data || null;
    return { turf, availability };
  } catch {
    return { turf: null, availability: null };
  }
}

export async function generateMetadata({
  params,
}: VenuePageProps): Promise<Metadata> {
  const { turfId } = await params;
  const today = new Date().toISOString().split("T")[0];
  const { turf } = await fetchVenuePreview(turfId, today);
  const name = turf?.name ? `${turf.name} — Book on Turfzy` : "Book Turf on Turfzy";
  return {
    title: name,
    description:
      "Check live slot availability and book instantly via Turfzy Web or App.",
  };
}

export default async function VenueQrLandingPage({
  params,
  searchParams,
}: VenuePageProps) {
  const { turfId } = await params;
  const query = await searchParams;
  const today = query.date || new Date().toISOString().split("T")[0];
  const { turf, availability } = await fetchVenuePreview(turfId, today);

  const turfName = turf?.name || "Turfzy Venue";
  const location = [turf?.address, turf?.city].filter(Boolean).join(", ");
  const dayPrice = turf?.weekdayDayPrice ?? 0;

  const bookedSlots = new Set<string>(
    (availability?.bookedSlots || []).map((b: any) => b.startTime)
  );
  const openSlots = (availability?.slotPricing || [])
    .filter((s: any) => !bookedSlots.has(s.startTime) && !s.isWaitlistAvailable)
    .slice(0, 6);

  const deepLinkUrl = `turfzy://venue/${encodeURIComponent(turfId)}?src=${encodeURIComponent(
    query.src || "gate_qr"
  )}`;
  const playStoreUrl = `https://play.google.com/store/apps/details?id=com.turfzy.app&referrer=${encodeURIComponent(
    `turfId=${turfId}&src=${query.src || "gate_qr"}`
  )}`;
  const quickWebUrl = `${CUSTOMER_WEB_BASE}/book-slot?turfId=${encodeURIComponent(
    turfId
  )}`;

  return (
    <section className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-12 text-white">
      <div className="rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-lime-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime-400">
          Instant Gate Booking
        </div>

        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
          {turfName}
        </h1>
        {location && (
          <p className="mt-1 text-sm text-white/65">{location}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-white/80">
          {dayPrice > 0 && (
            <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5">
              Starting ₹{dayPrice}/hr
            </span>
          )}
          {turf?.openTime && turf?.closeTime && (
            <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5">
              Hours: {turf.openTime} – {turf.closeTime}
            </span>
          )}
        </div>

        {/* Live Slot Preview */}
        <div className="mt-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/50">
            Today&apos;s Open Slots ({today})
          </p>
          {openSlots.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {openSlots.map((slot: any) => (
                <a
                  key={slot.startTime}
                  href={`${quickWebUrl}&date=${encodeURIComponent(
                    today
                  )}&startTime=${encodeURIComponent(slot.startTime)}`}
                  className="flex flex-col rounded-xl border border-lime-400/30 bg-lime-400/10 px-3 py-2 text-left transition hover:bg-lime-400/20"
                >
                  <span className="text-xs font-extrabold text-white">
                    {slot.startTime} – {slot.endTime}
                  </span>
                  <span className="text-xs font-bold text-lime-300">
                    ₹{slot.finalPrice}
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs text-white/60">
              Tap below to view full live calendar &amp; waitlist options.
            </p>
          )}
        </div>

        {/* Dual Action Choice: Quick Web vs App */}
        <div className="mt-7 flex flex-col gap-3">
          <a
            href={quickWebUrl}
            className="flex w-full items-center justify-center rounded-2xl bg-lime-400 px-5 py-3.5 text-sm font-black text-black transition hover:bg-lime-300"
          >
            Quick Book on Web (No Download)
          </a>

          <a
            href={deepLinkUrl}
            className="flex w-full items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Open in Turfzy App
          </a>

          <a
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-xs font-semibold text-white/60 underline underline-offset-4 hover:text-white"
          >
            Don&apos;t have the app? Download Turfzy on Google Play
          </a>
        </div>
      </div>

      <div className="text-center text-xs text-white/40">
        <Link href="/" className="hover:text-white/70">
          Powered by Turfzy
        </Link>
      </div>
    </section>
  );
}
