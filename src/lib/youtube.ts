import { logger } from '@/lib/logger';

const API_BASE = 'https://www.googleapis.com/youtube/v3';

// @coachjoshofficial's uploads playlist: the channel ID with its "UC" prefix swapped for "UU"
const UPLOADS_PLAYLIST_ID = 'UUkD8rH1YNJ3TvCWf9xzQ-eA';

// Shorts can run up to 3 minutes, so anything longer is a full video
const MAX_SHORT_SECONDS = 180;

// Several Shorts go up a day, so the newest full video can be 100+ uploads back.
// 10 pages of 50 covers roughly two months.
const MAX_PAGES = 10;

export interface FeaturedVideo {
  id: string;
  title: string;
  thumbnail: string;
}

interface PlaylistItemsResponse {
  nextPageToken?: string;
  items?: { contentDetails: { videoId: string } }[];
}

interface VideosResponse {
  items?: {
    id: string;
    snippet: {
      title: string;
      publishedAt: string;
      thumbnails: Partial<Record<'maxres' | 'high' | 'medium', { url: string }>>;
    };
    contentDetails: { duration?: string };
  }[];
}

// Shown when the YouTube API is unavailable, so the card never disappears
export const FALLBACK_VIDEO: FeaturedVideo = {
  id: 'lqQ9b-02Zjc',
  title: 'What to Do After You Throw a Punch (Line up Method)',
  thumbnail: 'https://i.ytimg.com/vi/lqQ9b-02Zjc/maxresdefault.jpg',
};

function durationInSeconds(duration = ''): number {
  const match = duration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return 0;
  const [, hours = '0', minutes = '0', seconds = '0'] = match;
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

async function youtubeGet<T>(path: string, params: Record<string, string>): Promise<T> {
  const res = await fetch(`${API_BASE}/${path}?${new URLSearchParams(params)}`, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`YouTube ${path} request failed with ${res.status}`);
  return res.json();
}

/** The channel's newest full-length video (no Shorts), or a fixed popular one if YouTube can't be reached. */
export async function getFeaturedVideo(): Promise<FeaturedVideo> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return FALLBACK_VIDEO;

  try {
    let pageToken: string | undefined;

    for (let page = 0; page < MAX_PAGES; page++) {
      const uploads = await youtubeGet<PlaylistItemsResponse>('playlistItems', {
        part: 'contentDetails',
        playlistId: UPLOADS_PLAYLIST_ID,
        maxResults: '50',
        key,
        ...(pageToken && { pageToken }),
      });
      const ids = uploads.items?.map((item) => item.contentDetails.videoId) ?? [];
      if (ids.length === 0) break;

      const videos = await youtubeGet<VideosResponse>('videos', {
        part: 'snippet,contentDetails',
        id: ids.join(','),
        key,
      });
      const latest = (videos.items ?? [])
        .filter((video) => durationInSeconds(video.contentDetails.duration) > MAX_SHORT_SECONDS)
        .sort((a, b) => b.snippet.publishedAt.localeCompare(a.snippet.publishedAt))[0];

      if (latest) {
        const { maxres, high, medium } = latest.snippet.thumbnails;
        return {
          id: latest.id,
          title: latest.snippet.title,
          thumbnail:
            (maxres ?? high ?? medium)?.url ?? `https://i.ytimg.com/vi/${latest.id}/hqdefault.jpg`,
        };
      }

      pageToken = uploads.nextPageToken;
      if (!pageToken) break;
    }
  } catch (error) {
    logger.error('Failed to load the featured YouTube video', { error: String(error) });
  }

  return FALLBACK_VIDEO;
}
