import { ExternalLink, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { footerNavigation } from '../../data/navigation';
import { site } from '../../data/site';

export default function Footer() {
  return (
    <footer className="border-t-4 border-brand-500 bg-obsidian text-gray-200">
      <div className="civic-container py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[2px] bg-brand-500 text-paper">
                <Landmark className="size-4" aria-hidden="true" />
              </span>
              <p className="font-display text-lg font-bold text-paper">
                {site.name}
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-gray-200">
              {site.description} Source dates and known gaps are shown
              throughout the guide.
            </p>
            <a
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm text-paper underline decoration-paper/50 underline-offset-[0.2em] transition-colors duration-150 hover:decoration-paper"
              href={site.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Official Angeles City website
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
          {footerNavigation.mainSections.map(section => (
            <div key={section.title}>
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-gray-200">
                {section.title}
              </p>
              <ul className="space-y-1">
                {section.links.map(link => (
                  <li key={link.href}>
                    {link.href.startsWith('https:') ? (
                      <a
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm text-paper underline decoration-paper/40 underline-offset-[0.2em] transition-colors duration-150 hover:decoration-paper"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                        <ExternalLink
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <Link
                        className="inline-flex min-h-11 items-center rounded-[2px] text-sm text-paper underline decoration-paper/40 underline-offset-[0.2em] transition-colors duration-150 hover:decoration-paper"
                        to={link.href}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-paper/15 pt-6 text-sm text-gray-200">
          <p>
            A community project. Government transactions take place on official
            systems. Source materials retain their own terms. Built on{' '}
            <a
              href="https://github.com/iyanski/betterlocalgov"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-1 rounded-[2px] text-paper underline decoration-paper/50 underline-offset-[0.2em] hover:decoration-paper"
            >
              BetterLocalGov
              <ExternalLink
                className="inline size-3.5 shrink-0 self-center"
                aria-hidden="true"
              />
            </a>
            . Project code:{' '}
            <a
              href="https://github.com/ongods/betterangeles/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-1 rounded-[2px] text-paper underline decoration-paper/50 underline-offset-[0.2em] hover:decoration-paper"
            >
              CC0 1.0
              <ExternalLink
                className="inline size-3.5 shrink-0 self-center"
                aria-hidden="true"
              />
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
