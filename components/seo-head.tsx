import Head from "next/head"

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
}

export function SEOHead({
  title = "Wildflow Jungle Yoga Safari Homestay - Authentic Nepali Experience in Chitwan",
  description = "Experience authentic Nepali hospitality at Wildflow Jungle Yoga Safari Homestay in Meghauli, Chitwan. Family-run homestay offering jungle safaris, yoga, organic food, and peaceful nature experiences.",
  keywords = "Nepal homestay, Chitwan jungle safari, yoga retreat, authentic Nepali experience, Meghauli accommodation, family homestay, organic food, nature experiences",
  image = "/placeholder.svg?height=630&width=1200",
  url = "https://wildflowhomestay.com",
}: SEOHeadProps) {
  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Wildflow Jungle Yoga Safari Homestay" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Wildflow Jungle Yoga Safari Homestay" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="geo.region" content="NP-3" />
      <meta name="geo.placename" content="Chitwan, Nepal" />
      <meta name="geo.position" content="27.5291;84.3542" />
      <meta name="ICBM" content="27.5291, 84.3542" />

      {/* Favicon */}
      <link rel="icon" href="/assets/img113.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/assets/img113.ico" />
      <link rel="icon" type="image/png" sizes="32x32" href="/assets/img113.ico" />
      <link rel="icon" type="image/png" sizes="16x16" href="/assets/img113.ico" />
      <link rel="shortcut icon" href="/assets/img113.ico" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LodgingBusiness",
            name: "Wildflow Jungle Yoga Safari Homestay",
            description: description,
            image: image,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Meghauli",
              addressLocality: "Chitwan",
              addressCountry: "Nepal",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "27.5291",
              longitude: "84.3542",
            },
            url: url,
            telephone: "+977-9845802376",
            email: "hariadhikari06@gmail.com",
            priceRange: "$25-$60",
            amenityFeature: ["Free WiFi", "Organic Food", "Yoga Classes", "Nature Walks", "Cultural Programs"],
          }),
        }}
      />
    </Head>
  )
}
