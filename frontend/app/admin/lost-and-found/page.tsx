import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function AdminLostAndFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
            Role: Admin
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Lost &amp; Found Desk
          </h1>
          <p className="text-sm text-ink-sec">
            Review claims, confirm desk handovers via QR, and moderate flagged
            posts.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card
            badge="Claimed"
            title="Casio fx-991EX Calculator"
            description="Found by Riya S. · Claimed by Aman V. Verification passed; awaiting handover QR scan."
          />
          <Card
            badge="At Desk"
            title="Student ID Card"
            description="Found by Aarav K. · Held at Library Desk. Match student in person before return."
          />
          <Card
            badge="Flagged"
            title="Suspicious Post"
            description="Reported by 2 students. Pending admin moderation review."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
