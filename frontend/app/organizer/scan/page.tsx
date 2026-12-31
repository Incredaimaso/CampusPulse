import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { QrCode, ShieldCheck } from "lucide-react";

export default function OrganizerScanPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
            Role: Organizer
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Scan &amp; Verify Attendance
          </h1>
          <p className="text-sm text-ink-sec">
            Scan a student&apos;s 20-second rotating QR, compare their verified
            photo, and confirm attendance.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-outline bg-surface p-6">
            <h2 className="text-lg font-semibold text-ink">
              1. Scan Student&apos;s Dynamic QR
            </h2>
            <div className="my-5 flex h-64 items-center justify-center rounded-2xl border border-dashed border-outline bg-tonal">
              <QrCode className="h-16 w-16 text-primary" />
            </div>
            <p className="text-xs text-ink-muted">
              Server automatically checks token signature, 20-second expiry
              window, and rejects duplicate scans or screenshots.
            </p>
          </section>

          <section className="rounded-3xl border border-outline bg-surface p-6 space-y-4">
            <h2 className="text-lg font-semibold text-ink">
              2. Compare Photo &amp; Confirm
            </h2>
            <div className="flex items-center gap-4 rounded-2xl border border-outline bg-canvas p-4">
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-tonal text-xs font-semibold text-ink-sec">
                Photo
              </span>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Profile
                </span>
                <p className="text-base font-bold text-ink">Student Name</p>
                <p className="text-xs text-ink-muted">ID: TBI-26200459</p>
              </div>
            </div>
            <p className="rounded-2xl border border-dashed border-outline bg-tonal px-4 py-3 text-xs text-ink-sec">
              Only consented profile photos are shown. College ID images are not
              stored.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <span className="rounded-full bg-primary py-2.5 text-center text-sm font-semibold text-on-primary">
                Confirm
              </span>
              <span className="rounded-full border border-outline bg-surface py-2.5 text-center text-sm font-semibold text-ink">
                Reject
              </span>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
