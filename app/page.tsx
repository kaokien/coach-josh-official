// app/page.tsx
import { Suspense } from 'react';
import LandingPage from '@/components/landing-page';

export const metadata = {
  title: 'Coach Josh Official | Boxing Training & Fight IQ',
  description: 'Master the slip, the shift, and the science of striking. Technical drills from the coach behind 150M+ views. Online programs & 1-on-1 training.',
  openGraph: {
    title: 'Coach Josh Official | Boxing Training',
    description: 'Stop throwing arm punches. Master the science of striking.',
    images: ['/og-image.jpg'],
  },
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#010101]" />}>
      <LandingPage />
    </Suspense>
  );
}
 
