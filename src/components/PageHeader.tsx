import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  accent?: 'purple' | 'cyan' | 'pink';
}

export default function PageHeader({
  badge,
  titlePrefix,
  titleHighlight,
  description,
  breadcrumbs,
  accent = 'purple',
}: PageHeaderProps) {
  const badgeClasses =
    accent === 'cyan'
      ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
      : accent === 'pink'
      ? 'bg-pink-500/10 border-pink-500/30 text-pink-300'
      : 'bg-purple-500/10 border-purple-500/25 text-purple-300';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-gray-400">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <li key={crumb.label} className="flex items-center gap-2">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-600" />}
                {crumb.href && !isLast ? (
                  <Link href={crumb.href} className="hover:text-purple-400 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-cyan-400 font-semibold" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Page H1 Header */}
      <header className="text-center max-w-3xl mx-auto mb-14">
        <span
          className={`inline-block text-xs font-mono uppercase tracking-widest px-3.5 py-1 rounded-full border mb-4 ${badgeClasses}`}
        >
          {badge}
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
          {titlePrefix} <span className="text-gradient">{titleHighlight}</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed font-light">
          {description}
        </p>
      </header>
    </div>
  );
}
