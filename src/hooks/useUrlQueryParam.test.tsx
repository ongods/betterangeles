import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  shouldSyncExternalUrlValue,
  useUrlQueryParam,
} from './useUrlQueryParam';

function SearchInputProbe({ urlValue }: { urlValue: string }) {
  const [value] = useUrlQueryParam(urlValue, () => undefined);
  return <input value={value} readOnly />;
}

describe('useUrlQueryParam', () => {
  it('initializes controlled value from URL query parameter', () => {
    const html = renderToStaticMarkup(<SearchInputProbe urlValue="permit" />);
    expect(html).toContain('value="permit"');
  });

  it('ignores unchanged or self-committed URL echoes while syncing external resets', () => {
    expect(shouldSyncExternalUrlValue('Balibago', 'Balibago', 'Balibago')).toBe(
      false
    );
    expect(shouldSyncExternalUrlValue('Balibago', '', 'Balibago')).toBe(false);
    expect(shouldSyncExternalUrlValue('', 'Balibago', 'Balibago')).toBe(true);
  });
});
