import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function AdminBlackHolePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 space-y-1">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
            Role: Admin
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Black Hole Queue
          </h1>
          <p className="text-sm text-ink-sec">
            Review reports, group duplicates, assign fixes, and handle spam
            submissions.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card
            badge="Working"
            title="#104 · Wi-Fi not working in Lab 302"
            description="Submitted by Divyanshu (12 trust pts). No duplicates detected."
          />
          <Card
            badge="Needs Review"
            title="#103 · Projector flickers during class"
            description="Submitted by Riya S. (6 trust pts). 2 similar reports grouped."
          />
          <Card
            badge="Flagged"
            title="#102 · Random spam text"
            description="2nd fake report this week. 3 confirmed fake reports trigger a 48h pause."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
