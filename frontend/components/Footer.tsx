import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-outline bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-ink">CampusPulse</p>
          <p className="text-xs text-ink-muted">
            © 2026 CampusPulse · Graphic Era University
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-sec">
          <Link href="/dashboard" className="hover:text-ink transition">
            Dashboard
          </Link>
          <Link href="/black-hole" className="hover:text-ink transition">
            Black Hole
          </Link>
          <Link href="/clubs" className="hover:text-ink transition">
            Clubs
          </Link>
          <Link href="/lost-and-found" className="hover:text-ink transition">
            Lost &amp; Found
          </Link>

          <span className="hidden h-4 w-px bg-outline sm:inline-block" />

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Incredaimaso/CampusPulse"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-outline bg-tonal text-ink-sec transition hover:text-ink"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
              </svg>
            </a>
            <a
              href="mailto:campuspulse@example.com"
              aria-label="Contact email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-outline bg-tonal text-ink-sec transition hover:text-ink"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
