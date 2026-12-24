import { getFeaturedVideo } from '@/lib/youtube';
import LinksContent from './links-content';

// Re-check for a new video at most once an hour
export const revalidate = 3600;

export default async function LinksPage() {
  return <LinksContent video={await getFeaturedVideo()} />;
}
