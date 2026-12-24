import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { nameTap, trackTap } from '@/lib/link-taps';

describe('link taps', () => {
  const sent: string[] = [];
  const view = (url: string) => sent.push(nameTap({ type: 'pageview', url }).url);

  beforeEach(() => {
    sent.length = 0;
    window.va = () => view('https://example.com/links?utm_source=ig');
  });
  afterEach(() => {
    delete window.va;
  });

  it('names the tap, then leaves later page views alone', () => {
    trackTap('boxing-blueprint');
    view('https://example.com/ugc');
    expect(sent).toEqual(['https://example.com/links/tap/boxing-blueprint', 'https://example.com/ugc']);
  });

  it('ignores taps made before the visitor counter loads', () => {
    delete window.va;
    trackTap('boxing-blueprint');
    view('https://example.com/links');
    expect(sent).toEqual(['https://example.com/links']);
  });
});
