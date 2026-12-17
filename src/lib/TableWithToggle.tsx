/**
 * Table component with view toggle functionality
 */

import {
  type ReactNode,
  type HTMLAttributes,
  useState,
  useMemo,
  useEffect,
} from 'react';
import { Table, List } from 'lucide-react';
import { type TypographyTheme } from './typographyThemes';

import { tableData as readTableData } from './tableData';

// Custom Table Component with view toggle
export const TableWithToggle = ({
  children,
  theme,
  ...props
}: {
  children: ReactNode;
  theme: TypographyTheme;
} & HTMLAttributes<HTMLTableElement>) => {
  const [viewMode, setViewMode] = useState<'table' | 'list'>('table');
  const [isMobile, setIsMobile] = useState(false);

  // Set responsive default view
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 640); // sm breakpoint
    };

    // Check on mount
    checkScreenSize();

    // Listen for resize events
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Set default view based on screen size
  useEffect(() => {
    if (isMobile) {
      setViewMode('list');
    } else {
      setViewMode('table');
    }
  }, [isMobile]);

  const tableData = useMemo(() => readTableData(children), [children]);

  return (
    <div className="mb-6">
      {/* View Toggle Buttons */}
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          aria-pressed={viewMode === 'table'}
          onClick={() => setViewMode('table')}
          className={`inline-flex min-h-11 items-center gap-2 rounded-[2px] border px-3 text-sm font-medium transition-colors duration-150 ${
            viewMode === 'table'
              ? 'border-brand-500 bg-brand-500 text-paper'
              : 'border-control-border bg-paper text-ink hover:border-ink hover:bg-paper-subtle'
          }`}
        >
          <Table size={16} aria-hidden="true" />
          Table
        </button>
        <button
          type="button"
          aria-pressed={viewMode === 'list'}
          onClick={() => setViewMode('list')}
          className={`inline-flex min-h-11 items-center gap-2 rounded-[2px] border px-3 text-sm font-medium transition-colors duration-150 ${
            viewMode === 'list'
              ? 'border-brand-500 bg-brand-500 text-paper'
              : 'border-control-border bg-paper text-ink hover:border-ink hover:bg-paper-subtle'
          }`}
        >
          <List size={16} aria-hidden="true" />
          List
        </button>
      </div>

      {viewMode === 'table' ? (
        <div className="overflow-x-auto">
          <table
            className={`${theme.components.table} sticky-table`}
            style={
              {
                '--first-col-width': '12rem',
              } as React.CSSProperties
            }
            {...props}
          >
            {children}
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          {tableData?.rows && tableData.rows.length > 0 ? (
            tableData.rows.map((row, index) => (
              <div
                key={index}
                className="rounded-none border border-rule bg-paper p-4"
              >
                <div className="grid gap-3">
                  {tableData.headers.map((header, headerIndex) => (
                    <div
                      key={headerIndex}
                      className="flex flex-col sm:flex-row sm:items-center"
                    >
                      <div className="mb-1 text-sm font-semibold text-ink sm:mb-0 sm:w-1/3 sm:pr-4">
                        {header}:
                      </div>
                      <div className="text-sm text-ink-body sm:w-2/3">
                        {row[headerIndex] ?? ''}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="notice notice-caution p-4 text-sm">
              <p>
                No table rows are available. Switch to Table to view the
                original content.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
