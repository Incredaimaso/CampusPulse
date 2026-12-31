import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CardProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
  actionLabel?: string;
  actionHref?: string;
  children?: React.ReactNode;
}

export default function Card({
  title,
  description,
  image,
  imageAlt = "",
  badge,
  actionLabel,
  actionHref,
  children,
}: CardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-3xl border border-outline bg-surface p-5 transition hover:border-primary/40">
      {image ? (
        <div className="mb-4 overflow-hidden rounded-2xl border border-outline bg-tonal">
          <img
            src={image}
            alt={imageAlt || title}
            className="h-40 w-full object-cover"
          />
        </div>
      ) : (
        children && (
          <div className="mb-4 flex h-32 w-full items-center justify-center rounded-2xl border border-outline bg-tonal">
            {children}
          </div>
        )
      )}

      {badge && (
        <span className="mb-2 inline-flex w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary">
          {badge}
        </span>
      )}

      <h3 className="text-lg font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-sec">
        {description}
      </p>

      {actionLabel && actionHref && (
        <div className="mt-5 pt-3 border-t border-outline/70">
          <Link
            href={actionHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-tonal px-4 py-2 text-xs font-semibold text-primary transition hover:bg-accent-soft"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </article>
  );
}
