import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

export interface SubNavItem {
  label: string;
  href: string;
}

export interface SubNavProps {
  items: SubNavItem[];
  label: string;
}

const topLevelRoutes = new Set(['/', '/services', '/government', '/contact']);

function isItemActive(pathname: string, href: string): boolean {
  if (pathname === href) return true;
  if (topLevelRoutes.has(href)) return false;
  return pathname.startsWith(`${href}/`);
}

export default function SubNav({ items, label }: SubNavProps) {
  const { pathname } = useLocation();

  return (
    <nav aria-label={label} className="border-b border-rule bg-paper-tint">
      <div className="civic-container">
        <ul className="-mb-px flex items-center gap-1 overflow-x-auto">
          {items.map(item => {
            const active = isItemActive(pathname, item.href);
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  to={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-3 py-2 text-sm no-underline transition-colors duration-150',
                    active
                      ? 'border-brand-500 font-semibold text-ink'
                      : 'border-transparent font-medium text-ink-body hover:border-rule-strong hover:text-ink'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
