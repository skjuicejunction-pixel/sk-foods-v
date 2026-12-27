
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://sk-foods.co.in"),

  title: {
    default: "SK Foods | Corporate Catering & Food Solutions in Bengaluru",
    template: "%s | SK Foods",
  },

  description:
    "SK Foods provides corporate catering, office food solutions, pantry services, fresh juices, healthy snacks and customised food packages in Bengaluru.",

  applicationName: "SK Foods",

  keywords: [
    "SK Foods",
    "Corporate Catering Bangalore",
    "Corporate Catering Bengaluru",
    "Office Food Services",
    "Corporate Pantry Management",
    "Office Snacks Delivery",
    "Fresh Juices Bangalore",
    "Corporate Event Catering",
    "Bulk Food Orders Bangalore",
  ],

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  verification: {
    google: "La0NTbXPcFGkJUAro-Hy0dmix6a2bbeOHlBfbTNnsds",
  },

  openGraph: {
    title: "SK Foods | Corporate Catering & Food Solutions",
    description:
      "Discover corporate catering, office food solutions, fresh juices, snacks and customised food packages from SK Foods.",
    url: "https://sk-foods.co.in",
    siteName: "SK Foods",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SK Foods | Corporate Catering & Food Solutions",
    description:
      "Corporate catering, office food solutions, fresh juices and snacks by SK Foods.",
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
    "Corporate catering, office food solutions, fresh juices, snacks and customised food packages in Bengaluru.",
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
      opens: "04:00",
      closes: "23:00",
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
