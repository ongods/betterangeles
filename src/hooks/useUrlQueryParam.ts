import { useEffect, useRef, useState } from 'react';

const SYNC_DELAY_MS = 150;

/**
 * Resolves whether an incoming URL value represents an external change (e.g. Clear filters or
 * browser navigation) rather than a delayed echo of our own latest commit.
 */
export function shouldSyncExternalUrlValue(
  urlValue: string,
  prevUrlValue: string,
  lastCommitted: string
): boolean {
  return urlValue !== prevUrlValue && urlValue !== lastCommitted;
}

/**
 * Keeps a controlled search input responsive while debouncing updates to a URL query parameter.
 * Prevents fast keystrokes from being dropped by asynchronous router URL updates while still
 * syncing external URL changes (e.g. Clear filters or browser back/forward).
 */
export function useUrlQueryParam(
  urlValue: string,
  onCommit: (next: string) => void
): [string, (next: string) => void] {
  const [value, setValue] = useState(urlValue);
  const prevUrlValue = useRef(urlValue);
  const lastCommitted = useRef(urlValue);
  const timerRef = useRef<number | undefined>(undefined);
  const onCommitRef = useRef(onCommit);
  onCommitRef.current = onCommit;

  useEffect(() => {
    if (
      shouldSyncExternalUrlValue(
        urlValue,
        prevUrlValue.current,
        lastCommitted.current
      )
    ) {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
        timerRef.current = undefined;
      }
      lastCommitted.current = urlValue;
      setValue(urlValue);
    }
    prevUrlValue.current = urlValue;
  }, [urlValue]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const setQuery = (next: string) => {
    lastCommitted.current = next;
    setValue(next);
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = undefined;
      onCommitRef.current(next);
    }, SYNC_DELAY_MS);
  };

  return [value, setQuery];
}
