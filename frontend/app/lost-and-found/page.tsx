import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import { EyeOff, Package } from "lucide-react";

export default function LostAndFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Lost &amp; Found
          </h1>
          <p className="text-sm text-ink-sec">
            Post lost or found items. Pickup details stay private until
            ownership is verified.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Card
            badge="Found"
            title="Casio fx-991EX Calculator"
            description="Lecture Hall 2 · Bench 4. Found by Riya S. Verification question required before pickup details unlock."
          >
            <Package className="h-9 w-9 text-primary" />
          </Card>

          <Card
            badge="Blurred"
            title="Student ID Card"
            description="Central Library · 2nd Floor. Sensitive details remain blurred until ownership is verified."
          >
            <EyeOff className="h-9 w-9 text-primary" />
          </Card>

          <Card
            badge="Lost"
            title="Earbuds Charging Case"
            description="Placeholder lost item entry. Report-a-sighting flow will be added with backend integration."
          >
            <Package className="h-9 w-9 text-primary" />
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
