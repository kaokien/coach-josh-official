import { pageview, type BeforeSendEvent } from '@vercel/analytics';

/**
 * Records taps on /links as page views named /links/tap/<name>, because Vercel's
 * custom events are not available on its free plan.
 *
 * The name is added in beforeSend rather than passed to pageview({ path }): Vercel's
 * script keeps a passed path and would report every later page under it.
 */
const pendingTaps: string[] = [];

export function trackTap(name: string) {
  if (!window.va) return;
  pendingTaps.push(name);
  pageview({});
}

export function nameTap(event: BeforeSendEvent): BeforeSendEvent {
  const name = pendingTaps.shift();
  if (!name) return event;
  return { ...event, url: new URL(`/links/tap/${name}`, event.url).href };
}
