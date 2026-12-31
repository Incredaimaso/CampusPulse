import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

const stats = [
  { label: "My Issues", value: "04", note: "1 in progress" },
  { label: "Events Attended", value: "03", note: "Verified by QR" },
  { label: "Lost & Found", value: "07", note: "2 possible matches" },
  { label: "Points / Karma", value: "15", note: "12 trust · 3 karma" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Dashboard
          </h1>
          <p className="text-sm text-ink-sec">
            See what&apos;s new on campus. Live data will connect in later weeks.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-outline bg-surface p-5"
            >
              <p className="text-xs font-semibold text-ink-sec">{item.label}</p>
              <p className="mt-2 text-3xl font-bold text-primary">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{item.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Card
            badge="Notice"
            title="Winter Hackathon Sign-ups"
            description="Placeholder campus update card. Search and live notices will be wired up once the backend API is ready."
            actionLabel="View Black Hole"
            actionHref="/black-hole"
          />
          <Card
            badge="Schedule"
            title="Practical Exam Timetable"
            description="Placeholder entry for campus timetables and shared PDFs across departments."
            actionLabel="Open Clubs"
            actionHref="/clubs"
          />
          <Card
            badge="Update"
            title="Lost & Found Matches"
            description="Placeholder alert for newly posted found items matching student reports."
            actionLabel="Open Board"
            actionHref="/lost-and-found"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
