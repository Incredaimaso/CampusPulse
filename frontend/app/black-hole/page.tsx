import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import { ShieldAlert } from "lucide-react";

export default function BlackHolePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-6 space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Black Hole
          </h1>
          <p className="text-sm text-ink-sec">
            Report a campus problem and track when it gets fixed.
          </p>
        </div>

        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-outline bg-accent-soft px-4 py-3 text-sm font-medium text-ink">
          <ShieldAlert className="h-5 w-5 shrink-0 text-primary" />
          <span>
            Real reports earn +1 point. Repeated fake reports pause posting for
            48 hours.
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Card
            badge="Working"
            title="#104 · Wi-Fi not working in Lab 302"
            description="CS Block · 3rd Floor. Placeholder ticket card showing how photo-backed issue tracking will look."
          />
          <Card
            badge="Open"
            title="#103 · Projector flickers during class"
            description="Lecture Hall 2. Placeholder ticket awaiting admin review and duplicate check."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
