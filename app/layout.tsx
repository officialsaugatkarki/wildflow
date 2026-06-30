import type React from "react"
import type { Metadata, Viewport } from "next"
import { DM_Serif_Display, Inter } from "next/font/google"
import "./globals.css"
import { ClientLayout } from "@/components/client-layout"

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  // Additional mobile-specific viewport settings
  viewportFit: 'cover',
  themeColor: '#1a4d3a',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://wildflow-homestay.com'),
  title: "Wildflow Homestay | Family-Run Eco-Retreat in Chitwan Nepal | Yoga & Jungle Safari",
  description:
    "Experience authentic Nepali hospitality with the Adhikari family in Meghauli, Chitwan. Eco-friendly homestay offering yoga retreats, jungle safaris, and organic farm-to-table meals near Chitwan National Park.",
  keywords: "homestay in Chitwan, yoga retreat Nepal, jungle safari stay Nepal, eco-retreat Chitwan National Park, family homestay Meghauli, organic food Nepal, authentic Nepal experience, sustainable tourism Chitwan, nature accommodation Nepal",

  icons: {
    icon: "/assets/img113.ico",
    shortcut: "/assets/img113.ico",
    apple: "/assets/img113.ico",
  },
  openGraph: {
    title: "Find Your Peace at Wildflow Homestay | Authentic Nepal Experience in Chitwan",
    description: "Step into our family home where jungle whispers meet morning yoga. The Adhikari family welcomes you to experience Nepal as it truly is—warm, wild, and wonderfully authentic.",
    images: [
      {
        url: "/assets/img109.png",
        width: 1200,
        height: 630,
        alt: "Adhikari family welcoming guests at Wildflow Homestay with traditional Nepali hospitality in Chitwan jungle setting",
      }
    ],
    type: "website",
    locale: "en_US",
    siteName: "Wildflow Homestay",
    url: "https://wildflow-homestay.com",
    countryName: "Nepal",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Your Peace at Wildflow Homestay | Authentic Nepal Experience",
    description: "Step into our family home where jungle whispers meet morning yoga. Experience Nepal as it truly is—warm, wild, and wonderfully authentic. 🇳🇵🧘‍♀️🌿",
    images: [
      {
        url: "/assets/img109.png",
        alt: "Adhikari family welcoming guests at Wildflow Homestay with traditional Nepali hospitality in Chitwan jungle setting",
      }
    ],
    site: "@wildflow_homestay",
    creator: "@wildflow_homestay",
  },
  // PWA and mobile app settings
  applicationName: "Wildflow Homestay",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Wildflow Homestay",
  },
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
  },
  generator: 'Next.js',
  creator: 'Wildflow Homestay',
  publisher: 'Wildflow Homestay',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="description" content="Experience authentic family-run homestay in Chitwan, Nepal with yoga retreats, jungle safaris, and organic meals." />
        <meta name="keywords" content="Chitwan homestay, Nepal jungle safari, yoga retreat Nepal, organic food Chitwan, eco travel Nepal" />
        <meta name="author" content="Wildflow Jungle Homestay" />

        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#1a4d3a" />
        <meta name="msapplication-TileColor" content="#1a4d3a" />
        <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />

        <meta property="og:title" content="Family-Run Homestay in Chitwan | Wildflow Jungle Retreat" />
        <meta property="og:description" content="Reconnect with nature at a peaceful jungle retreat in Chitwan, Nepal. Jungle safaris, yoga, and home-cooked meals await." />
        <meta property="og:image" content="/assets/img109.png" />
        <meta property="og:url" content="https://wildflow-homestay.com" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Wildflow Jungle Homestay | Yoga & Safari Retreat in Chitwan" />
        <meta name="twitter:description" content="Stay with a real Nepali family, explore the jungle, and find peace in nature." />
        <meta name="twitter:image" content="/assets/img109.png" />
        <meta name="twitter:site" content="@wildflow_homestay" />

        <link rel="icon" href="/assets/img113.ico" />
        <title>Wildflow Homestay | Jungle Yoga Retreat in Chitwan</title>
        
        {/* Preconnect to external domains for better performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for better mobile performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": ["LodgingBusiness", "LocalBusiness"],
                "name": "Wildflow Jungle Yoga Safari Homestay",
                "alternateName": "Wildflow Homestay",
                "description": "Family-run eco-homestay offering authentic Nepali hospitality, yoga retreats, jungle safaris, and organic farm-to-table meals in Meghauli, Chitwan.",
                "url": "https://wildflow-homestay.com",
                "telephone": "+977-XXXXXXXXX",
                "email": "hello@wildflow-homestay.com",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Meghauli",
                  "addressLocality": "Chitwan",
                  "addressRegion": "Bagmati Province",
                  "addressCountry": "Nepal"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": 27.5667,
                  "longitude": 84.4833
                },
                "openingHours": "Mo-Su 00:00-23:59",
                "priceRange": "$25-75",
                "currenciesAccepted": "USD, NPR",
                "paymentAccepted": "Cash, Credit Card, Bank Transfer",
                "amenityFeature": [
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Yoga Classes",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification", 
                    "name": "Jungle Safari Tours",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Organic Food",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "WiFi",
                    "value": true
                  }
                ],
                "founder": {
                  "@type": "Person",
                  "name": "Hari Adhikari",
                  "jobTitle": "Host & Yoga Instructor"
                },
                "foundingDate": "2023",
                "sameAs": [
                  "https://www.facebook.com/wildflow.homestay",
                  "https://www.instagram.com/wildflow_homestay"
                ],
                "image": [
                  "https://wildflow-homestay.com/assets/img109.png",
                  "https://wildflow-homestay.com/assets/img97.png"
                ],
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "4.9",
                  "reviewCount": "47",
                  "bestRating": "5",
                  "worstRating": "1"
                }
              }
            ])
          }}
        />
      </head>
      <body className={`${dmSerifDisplay.variable} ${inter.variable} font-sans antialiased overflow-x-hidden min-h-screen`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
