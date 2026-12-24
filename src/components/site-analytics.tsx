'use client';

import { Analytics } from '@vercel/analytics/react';
import { nameTap } from '@/lib/link-taps';

export default function SiteAnalytics() {
  return <Analytics beforeSend={nameTap} />;
}
