/**
 * Integration tests for getFeaturedVideo(), which picks the video
 * shown at the top of /links.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { server, http, HttpResponse } from './setup.integration';
import { FALLBACK_VIDEO, getFeaturedVideo } from '../../src/lib/youtube';

const YT_BASE = 'https://www.googleapis.com/youtube/v3';

interface FakeVideo {
  id: string;
  duration: string;
  publishedAt: string;
}

/** Serves each inner array as one page of the uploads playlist. */
function mockUploads(pages: FakeVideo[][]) {
  const all = pages.flat();
  const requestedPages: string[] = [];

  server.use(
    http.get(`${YT_BASE}/playlistItems`, ({ request }) => {
      const token = new URL(request.url).searchParams.get('pageToken') ?? '0';
      requestedPages.push(token);
      const index = Number(token);
      return HttpResponse.json({
        items: pages[index].map((v) => ({ contentDetails: { videoId: v.id } })),
        ...(index + 1 < pages.length && { nextPageToken: String(index + 1) }),
      });
    }),
    http.get(`${YT_BASE}/videos`, ({ request }) => {
      const ids = new URL(request.url).searchParams.get('id')!.split(',');
      return HttpResponse.json({
        items: all
          .filter((v) => ids.includes(v.id))
          .map((v) => ({
            id: v.id,
            snippet: {
              title: `Title ${v.id}`,
              publishedAt: v.publishedAt,
              thumbnails: { high: { url: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` } },
            },
            contentDetails: { duration: v.duration },
          })),
      });
    }),
  );

  return requestedPages;
}

describe('getFeaturedVideo', () => {
  const originalApiKey = process.env.YOUTUBE_API_KEY;

  beforeEach(() => {
    process.env.YOUTUBE_API_KEY = 'test-youtube-api-key';
  });

  afterEach(() => {
    process.env.YOUTUBE_API_KEY = originalApiKey;
    vi.restoreAllMocks();
  });

  it('skips newer Shorts, including ones up to 3 minutes long', async () => {
    mockUploads([
      [
        { id: 'short', duration: 'PT45S', publishedAt: '2026-12-21T10:00:00Z' },
        { id: 'longShort', duration: 'PT3M', publishedAt: '2026-12-20T10:00:00Z' },
        { id: 'full', duration: 'PT12M20S', publishedAt: '2026-12-14T10:00:00Z' },
      ],
    ]);

    expect(await getFeaturedVideo()).toEqual({
      id: 'full',
      title: 'Title full',
      thumbnail: 'https://i.ytimg.com/vi/full/hqdefault.jpg',
    });
  });

  it('picks the most recently published full video whatever order the API returns', async () => {
    mockUploads([
      [
        { id: 'older', duration: 'PT10M', publishedAt: '2026-12-10T10:00:00Z' },
        { id: 'newer', duration: 'PT1H2M', publishedAt: '2026-12-14T10:00:00Z' },
      ],
    ]);

    expect((await getFeaturedVideo()).id).toBe('newer');
  });

  it('looks further back when a whole page is Shorts', async () => {
    const requestedPages = mockUploads([
      [{ id: 'short', duration: 'PT30S', publishedAt: '2026-12-21T10:00:00Z' }],
      [{ id: 'full', duration: 'PT5M38S', publishedAt: '2026-11-20T10:00:00Z' }],
    ]);

    expect((await getFeaturedVideo()).id).toBe('full');
    expect(requestedPages).toEqual(['0', '1']);
  });

  it('falls back when there are only Shorts', async () => {
    mockUploads([[{ id: 'short', duration: 'PT30S', publishedAt: '2026-12-21T10:00:00Z' }]]);

    expect(await getFeaturedVideo()).toEqual(FALLBACK_VIDEO);
  });

  it('falls back when the API key is missing', async () => {
    delete process.env.YOUTUBE_API_KEY;

    expect(await getFeaturedVideo()).toEqual(FALLBACK_VIDEO);
  });

  it('falls back when YouTube returns an error', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    server.use(
      http.get(`${YT_BASE}/playlistItems`, () =>
        HttpResponse.json({ error: 'quota exceeded' }, { status: 403 }),
      ),
    );

    expect(await getFeaturedVideo()).toEqual(FALLBACK_VIDEO);
    expect(consoleError).toHaveBeenCalledOnce();
  });
});
