import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Settings &amp; Profile
          </h1>
          <p className="text-sm text-ink-sec">
            Your profile photo, points, privacy options, and theme.
          </p>
        </div>

        <section className="flex flex-col gap-4 rounded-3xl border border-outline bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-on-primary">
              D
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-ink">Divyanshu</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-primary border border-outline">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified
                </span>
              </div>
              <p className="text-xs text-ink-sec">Student · TBI-26200459</p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-outline bg-surface px-4 py-2 text-xs font-semibold text-ink">
            Change Photo (re-verify required)
          </span>
        </section>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Trust Points", "12"],
            ["Karma", "03"],
            ["Events Attended", "05"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-3xl border border-outline bg-surface p-5"
            >
              <p className="text-xs font-semibold text-ink-sec">{label}</p>
              <p className="mt-1 text-3xl font-bold text-primary">{value}</p>
            </div>
          ))}
        </div>

        <section className="mt-6 rounded-3xl border border-outline bg-surface p-6">
          <h2 className="mb-4 text-base font-bold text-ink">
            Preferences &amp; Privacy
          </h2>
          <div className="space-y-3 text-sm">
            {[
              ["Lost & Found display name", "First + Initial"],
              ["Theme mode", "Follows system (Light / Dark)"],
              ["Photo consent for organizer check-in", "Granted"],
              ["Issue & certificate notifications", "On"],
            ].map(([label, val]) => (
              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-outline bg-canvas px-4 py-3"
              >
                <span className="font-medium text-ink">{label}</span>
                <span className="rounded-full bg-tonal px-3 py-1 text-xs font-semibold text-primary">
                  {val}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
