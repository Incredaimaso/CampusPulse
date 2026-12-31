import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function OrganizerEventsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
            Role: Organizer
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Events &amp; Certificates
          </h1>
          <p className="text-sm text-ink-sec">
            Create events, assign authorized co-scanners, and issue certificates
            for confirmed attendees.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card
            badge="Live"
            title="Web Dev Jam"
            description="Today · 4:00 PM · LT-2. 32 verified check-ins across 2 authorized scanners."
            actionLabel="Open Scanner"
            actionHref="/organizer/scan"
          />
          <Card
            badge="Scheduled"
            title="Prompt Workshop"
            description="Thursday · 2:30 PM · Lab 302. Assign volunteer scanners before check-in opens."
            actionLabel="Open Scanner"
            actionHref="/organizer/scan"
          />
          <Card
            badge="Completed"
            title="Winter Hackathon"
            description="112 verified attendees. Ready to publish soft-copy certificates."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
