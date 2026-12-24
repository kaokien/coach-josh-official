// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Oswald, Courier_Prime, Bebas_Neue, Barlow } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs';
import ServiceWorkerRegistration from '@/components/pwa/service-worker-registration';
import CookieNotice from '@/components/cookie-notice';
import { ThemeProvider } from '@/components/theme-provider';
import SiteAnalytics from '@/components/site-analytics';
import { SpeedInsights } from '@vercel/speed-insights/next';
import "./globals.css";

// Load fonts with Next.js optimization
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["400", "700"],
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  variable: "--font-courier",
  display: "swap",
  weight: ["400", "700"],
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
  weight: "400",
});

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Viewport configuration for PWA
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#010101',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.coachjoshofficial.com'),
  title: {
    default: "Coach Josh Official | Boxing Training & Fight IQ",
    template: "%s | Coach Josh Official",
  },
  description: "Master the slip, the shift, and the science of striking. The methodology behind 150M+ views, now structured into a complete training system. Online programs & in-person training in Hamden, CT.",
  keywords: ["boxing training", "boxing coach", "fight IQ", "boxing drills", "Coach Josh", "boxing techniques"],
  authors: [{ name: "Coach Josh" }],
  creator: "Coach Josh Official",
  // PWA-specific meta
  applicationName: "Coach Josh",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Coach Josh",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.coachjoshofficial.com",
    siteName: "Coach Josh Official",
    title: "Coach Josh Official — Fight IQ Unlocked",
    description: "Boxing courses, coaching, and community. 150M+ views. Start free.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Coach Josh Official - Boxing Training",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coach Josh Official — Fight IQ Unlocked",
    description: "Boxing courses, coaching, and community. 150M+ views. Start free.",
    images: ["/og-image.jpg"],
    creator: "@coachjosh",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#c9a747",
          colorBackground: "#090909",
          colorText: "#f5f5f5",
          colorInputBackground: "#121212",
          colorInputText: "#f5f5f5",
          borderRadius: "12px",
        },
        elements: {
          card: "border border-white/[0.12] bg-[#090909] shadow-2xl",
          formButtonPrimary: "bg-[#c9a747] hover:bg-[#efd689] text-[#010101] font-bold rounded-full",
          formFieldInput: "border border-white/[0.14] bg-[#121212] text-[#f5f5f5] rounded-xl",
          headerTitle: "font-display tracking-wide",
          headerSubtitle: "font-body text-[#8f8f8f]",
        },
      }}
    >
      <html lang="en" className={`${oswald.variable} ${courierPrime.variable} ${bebasNeue.variable} ${barlow.variable}`} suppressHydrationWarning>
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "WebSite",
                    "name": "Coach Josh Official",
                    "url": "https://www.coachjoshofficial.com",
                    "description": "Boxing training programs, coaching, and digital courses from Coach Josh. 150M+ views.",
                    "potentialAction": {
                      "@type": "SearchAction",
                      "target": "https://www.coachjoshofficial.com/?q={search_term_string}",
                      "query-input": "required name=search_term_string"
                    }
                  },
                  {
                    "@type": "Person",
                    "@id": "https://www.coachjoshofficial.com/#coach",
                    "name": "Coach Josh",
                    "url": "https://www.coachjoshofficial.com",
                    "sameAs": [
                      "https://www.instagram.com/coachjoshofficial",
                      "https://www.youtube.com/@coachjoshofficial",
                      "https://www.tiktok.com/@coachjoshofficial"
                    ],
                    "jobTitle": "Boxing Coach",
                    "description": "Boxing coach and creator with 150M+ views. Technical striking, fight IQ, and structured training programs."
                  },
                  {
                    "@type": "Course",
                    "name": "Striking Blueprint",
                    "description": "The complete video course. 60+ lessons covering striking mechanics, footwork, defense, and fight IQ.",
                    "url": "https://www.coachjoshofficial.com/blueprint",
                    "provider": {
                      "@id": "https://www.coachjoshofficial.com/#coach"
                    }
                  },
                  {
                    "@type": "Product",
                    "name": "Elite Coaching",
                    "description": "Premium 1:1 coaching with direct access to Josh. Includes the Striking Blueprint, Video Course, and a custom training program.",
                    "image": "https://www.coachjoshofficial.com/og-image.jpg",
                    "url": "https://www.coachjoshofficial.com",
                    "brand": {
                      "@type": "Brand",
                      "name": "Coach Josh Official"
                    },
                    "offers": {
                      "@type": "Offer",
                      "price": "497.00",
                      "priceCurrency": "USD",
                      "availability": "https://schema.org/InStock",
                      "url": "https://www.coachjoshofficial.com",
                      "seller": {
                        "@id": "https://www.coachjoshofficial.com/#coach"
                      }
                    }
                  },
                  {
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                      {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://www.coachjoshofficial.com"
                      },
                      {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Striking Blueprint",
                        "item": "https://www.coachjoshofficial.com/blueprint"
                      },
                      {
                        "@type": "ListItem",
                        "position": 3,
                        "name": "Partner with Coach Josh",
                        "item": "https://www.coachjoshofficial.com/ugc"
                      },
                      {
                        "@type": "ListItem",
                        "position": 4,
                        "name": "Contact",
                        "item": "https://www.coachjoshofficial.com/contact"
                      }
                    ]
                  }
                ]
              })
            }}
          />
        </head>
        <body className="font-body antialiased" suppressHydrationWarning>
          {/* Skip to main content link for keyboard/screen reader users */}
          <a
            href="#main-content"
            className="absolute -top-10 left-4 z-[100] bg-[#090909] text-[#f5f5f5] px-4 py-2 border border-[#c9a747] rounded-full font-display uppercase text-sm tracking-wider transition-all focus:top-4"
          >
            Skip to main content
          </a>
          <ServiceWorkerRegistration />
          <ThemeProvider>
            {children}
            <CookieNotice />
          </ThemeProvider>
          <SiteAnalytics />
          <SpeedInsights />
        </body>
      </html>
    </ClerkProvider>
  );
}
