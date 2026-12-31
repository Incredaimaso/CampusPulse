import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";
import { AlertCircle, CalendarCheck, PackageSearch } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="min-w-0 flex-1">
        <Hero />

        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                Core Modules
              </h2>
              <p className="text-sm text-ink-sec">
                Three focused tools built to keep campus life organized.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <Card
              badge="Issues"
              title="Black Hole"
              description="Report broken lab gear, Wi-Fi issues, or room problems with a photo and track every ticket until it is fixed."
              actionLabel="Open Black Hole"
              actionHref="/black-hole"
            >
              <AlertCircle className="h-10 w-10 text-primary" />
            </Card>

            <Card
              badge="Attendance"
              title="Clubs"
              description="Show your 20-second rotating QR pass to an organizer, log verified attendance, and download your certificates."
              actionLabel="Open Clubs"
              actionHref="/clubs"
            >
              <CalendarCheck className="h-10 w-10 text-primary" />
            </Card>

            <Card
              badge="Community"
              title="Lost & Found"
              description="Post lost or found items with optional photo blurring, private verification checks, and QR-confirmed returns."
              actionLabel="Open Board"
              actionHref="/lost-and-found"
            >
              <PackageSearch className="h-10 w-10 text-primary" />
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
