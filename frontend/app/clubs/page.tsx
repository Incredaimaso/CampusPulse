import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, QrCode } from "lucide-react";

export default function ClubsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-ink">Clubs</h1>
          <p className="text-sm text-ink-sec">
            Show your rotating QR pass to an authorized organizer to mark
            attendance and download certificates.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <section className="rounded-3xl border border-outline bg-surface p-6">
              <h2 className="text-lg font-semibold text-ink">
                Attendance History
              </h2>
              <p className="mt-1 text-sm text-ink-sec">
                Verified club sessions will appear here after an organizer
                confirms your photo and QR pass.
              </p>
              <div className="mt-4 space-y-2.5">
                {["Web Dev Jam · Verified", "Prompt Workshop · Verified"].map(
                  (row) => (
                    <div
                      key={row}
                      className="rounded-2xl border border-outline bg-canvas px-4 py-3 text-sm font-medium text-ink"
                    >
                      {row}
                    </div>
                  )
                )}
              </div>
            </section>

            <section className="rounded-3xl border border-outline bg-surface p-6">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold text-ink">Certificates</h2>
              </div>
              <p className="mt-1 text-sm text-ink-sec">
                Downloadable PDF certificates will unlock here for verified
                events.
              </p>
            </section>
          </div>

          <aside className="rounded-3xl border border-outline bg-surface p-6 text-center lg:col-span-5">
            <h2 className="text-lg font-semibold text-ink">
              Your Attendance Pass
            </h2>
            <p className="mt-1 text-xs text-ink-sec">
              Placeholder for the 20-second rotating QR pass shown to event
              organizers.
            </p>
            <div className="mx-auto my-6 flex h-48 w-48 items-center justify-center rounded-3xl border border-dashed border-outline bg-tonal">
              <QrCode className="h-20 w-20 text-primary" />
            </div>
            <p className="rounded-full bg-accent-soft px-4 py-2 text-xs font-semibold text-primary">
              Refreshes every 20s · One-time use
            </p>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
