
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://sk-foods.co.in"),

  title: "SK Foods | Corporate Catering & Food Solutions in Bengaluru",

  description:
    "SK Foods provides corporate catering, pantry management, corporate cafeteria services, tuck shop, fresh juices, healthy snacks and food solutions in Bengaluru.",

  applicationName: "SK Foods",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  verification: {
    google: "La0NTbXPcFGkJUAro-Hy0dmix6a2bbeOHlBfbTNnsds",
  },

  openGraph: {
    title: "SK Foods | Quality You Can Taste",
    description:
      "Discover SK Foods for corporate catering, pantry management, fresh juices, snacks and food solutions in Bengaluru.",
    url: "https://sk-foods.co.in",
    siteName: "SK Foods",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SK Foods | Corporate Catering & Food Solutions",
    description:
      "Corporate catering, pantry management, fresh juices and healthy snacks by SK Foods.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SK Foods",
  url: "https://sk-foods.co.in",
  description:
    "SK Foods provides corporate catering, pantry management, cafeteria services, tuck shop, fresh juices and healthy snacks in Bengaluru.",
  email: "info@sk-foods.co.in",
  telephone: "+919603022970",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "No. 38, 1st Floor, Ashwini Layout, 2nd Main Road, Ejipura",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560047",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Bengaluru",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
