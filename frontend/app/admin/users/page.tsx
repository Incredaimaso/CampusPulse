import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function AdminUsersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
            Role: Admin
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Verify Students &amp; Roles
          </h1>
          <p className="text-sm text-ink-sec">
            Approve profile photos manually against college ID without storing
            ID images, and assign organizer roles.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card
            badge="Pending"
            title="Aarav Kulkarni"
            description="ID: TBI-26200112. Check college ID in person before approving profile photo."
          />
          <Card
            badge="Re-verify"
            title="Neha Rawat"
            description="ID: TBI-26200284. Profile photo changed — QR attendance paused until approved."
          />
          <Card
            badge="Paused"
            title="User #418"
            description="ID: TBI-26200418. 2 confirmed fake reports."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
