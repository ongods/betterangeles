import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
}

const formatLabel = (label: string) =>
  label ? label.charAt(0).toUpperCase() + label.slice(1) : '';

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className }) => {
  const location = useLocation();

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [{ label: 'Home', href: '/' }];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;
      const label = segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      breadcrumbs.push({
        label,
        href: isLast ? undefined : currentPath,
      });
    });

    return breadcrumbs;
  };

  const breadcrumbItems = items || generateBreadcrumbs();

  return (
    <nav
      className={cn('text-sm text-ink-muted', className)}
      aria-label="Breadcrumb"
    >
      <ol className="flex flex-wrap items-start gap-x-1.5 gap-y-1">
        {breadcrumbItems.map((item, index) => (
          <li
            key={item.href ?? `${item.label}-${index}`}
            className="inline-flex items-start gap-1.5"
          >
            {index === 0 && (
              <Home
                className="mt-2.5 size-4 shrink-0 text-ink-muted"
                aria-hidden="true"
              />
            )}
            {index > 0 && (
              <ChevronRight
                className="mt-2.5 size-4 shrink-0 text-rule-strong"
                aria-hidden="true"
              />
            )}
            {item.href ? (
              <Link
                to={item.href}
                className="-my-1 inline-flex min-h-11 items-center rounded-[2px] py-2 leading-snug text-brand-600 underline decoration-brand-600/50 underline-offset-[0.2em] transition-colors duration-150 hover:text-brand-700 hover:decoration-brand-700"
              >
                {formatLabel(item.label)}
              </Link>
            ) : (
              <span
                className="-my-1 inline-flex min-h-11 items-center py-2 font-medium leading-snug text-ink"
                aria-current="page"
              >
                {formatLabel(item.label)}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
