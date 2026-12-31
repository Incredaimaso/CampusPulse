import Link from "next/link";
import { ArrowRight, QrCode, Search, ShieldCheck } from "lucide-react";

interface HeroProps {
  headline?: string;
  subheadline?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export default function Hero({
  headline = "One calm place for campus issues, clubs & lost items.",
  subheadline = "Move notices, complaints, QR attendance, and lost-and-found pickups out of noisy WhatsApp groups without sharing your phone number.",
  primaryCtaLabel = "Open Dashboard",
  primaryCtaHref = "/dashboard",
  secondaryCtaLabel = "Sign in",
  secondaryCtaHref = "/login",
}: HeroProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-12">
      <div className="grid w-full min-w-0 items-center gap-8 rounded-3xl border border-outline bg-accent-soft/70 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-primary border border-outline">
            Built for Graphic Era &amp; campus life
          </span>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {headline}
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-ink-sec sm:text-base">
            {subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryCtaHref}
              className="inline-flex items-center rounded-full border border-outline bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:bg-tonal"
            >
              {secondaryCtaLabel}
            </Link>
          </div>
        </div>

        <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <div className="flex items-center gap-3.5 rounded-2xl border border-outline bg-surface p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tonal text-primary">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">Black Hole Reports</p>
              <p className="text-xs text-ink-muted">
                Track fixes with photos and trust points.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-outline bg-surface p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tonal text-primary">
              <QrCode className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">Secure 20s QR Pass</p>
              <p className="text-xs text-ink-muted">
                Verified photo check stops proxy attendance.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-outline bg-surface p-4 sm:col-span-2 lg:col-span-1">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tonal text-primary">
              <Search className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">Private Lost &amp; Found</p>
              <p className="text-xs text-ink-muted">
                Pickup details stay hidden until verified.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
