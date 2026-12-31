import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function AdminOverviewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
            Role: Admin
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Campus Overview
          </h1>
          <p className="text-sm text-ink-sec">
            Daily snapshot across issues, verifications, lost &amp; found, and
            notices.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Pending Issues", "05"],
            ["Pending Verifications", "09"],
            ["Unclaimed Items", "07"],
            ["Paused Accounts", "01"],
          ].map(([label, val]) => (
            <div
              key={label}
              className="rounded-3xl border border-outline bg-surface p-5"
            >
              <p className="text-xs font-semibold text-ink-sec">{label}</p>
              <p className="mt-2 text-3xl font-bold text-primary">{val}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card
            badge="Issues"
            title="Black Hole Queue"
            description="Review reports, group duplicates, assign fixes, and flag fake submissions."
            actionLabel="Open Queue"
            actionHref="/admin/black-hole"
          />
          <Card
            badge="Identity"
            title="Verify Students & Roles"
            description="Approve profile photos manually against college ID and manage organizer permissions."
            actionLabel="Open Users"
            actionHref="/admin/users"
          />
          <Card
            badge="Handover"
            title="Lost & Found Desk"
            description="Confirm desk handovers, review claims, and moderate flagged posts."
            actionLabel="Open Desk"
            actionHref="/admin/lost-and-found"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
