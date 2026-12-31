import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12 sm:px-6">
        <div className="w-full rounded-3xl border border-outline bg-surface p-7 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Sign in to CampusPulse
          </h1>
          <p className="mt-1.5 text-sm text-ink-sec">
            Choose your role and continue with your college ID. Auth logic will
            be added in Week 6.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-1 rounded-full bg-tonal p-1 text-center text-xs font-semibold">
            <Link
              href="/dashboard"
              className="rounded-full bg-primary py-2 text-on-primary"
            >
              Student
            </Link>
            <Link
              href="/organizer/events"
              className="rounded-full py-2 text-ink-sec hover:text-ink"
            >
              Organizer
            </Link>
            <Link
              href="/admin"
              className="rounded-full py-2 text-ink-sec hover:text-ink"
            >
              Admin
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink-sec">
                Email or Student ID
              </label>
              <input
                type="text"
                placeholder="Enter your college ID"
                className="w-full rounded-2xl border border-outline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-ink-sec">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full rounded-2xl border border-outline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-on-primary transition hover:bg-primary-hover"
            >
              Sign in
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
