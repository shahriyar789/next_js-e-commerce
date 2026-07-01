import Link from "next/link";

export function SectionHeader({
  tag,
  title,
  subtitle,
  href,
  hrefLabel = "View All",
}: {
  tag?: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div>
        {tag && (
          <span className="text-xs uppercase tracking-widest text-accent-red font-bold">
            {tag}
          </span>
        )}
        <h2 className="text-2xl md:text-3xl font-black tracking-tight mt-0.5">{title}</h2>
        {subtitle && <p className="text-muted text-sm mt-1">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="text-sm text-accent-red font-semibold border border-accent-red/30 hover:bg-accent-red/10 px-4 py-2 rounded-lg transition whitespace-nowrap mt-1"
        >
          {hrefLabel} →
        </Link>
      )}
    </div>
  );
}
