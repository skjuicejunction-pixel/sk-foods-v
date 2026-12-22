
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SK Foods | Corporate Catering & Food Solutions",

  description:
    "SK Foods provides corporate catering, pantry management, corporate cafeteria services, fresh juice, snacks and food solutions.",

  metadataBase: new URL("https://sk-foods.co.in"),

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
      "Explore SK Foods for quality food, snacks and catering solutions.",
    url: "https://sk-foods.co.in",
    siteName: "SK Foods",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
