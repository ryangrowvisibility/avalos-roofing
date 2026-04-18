import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avalos Roofing | Visalia, CA | Jay Avalos — 24/7 Roofing",
  description: "Visalia's 24/7 roofing experts. 4.8-star Google rating, 5-star Yelp. Full roof replacements in 3 days. Jay Avalos provides before/after photo documentation for every job. Serving Visalia and Central Valley.",
  openGraph: {
    title: "Avalos Roofing | 24/7 Roofing in Visalia, CA",
    description: "4.8★ Google · 5★ Yelp · 24/7 Available. Jay Avalos completes full roof replacements in 3 days including inspections. Before/after photo documentation on every job.",
    type: "website",
    images: ["https://lh3.googleusercontent.com/gps-cs-s/APNQkAE_8h3ovidMPyKuSbgWZ64EqaWImvNYQN6cnGbgQKKG_V4zX6Su7I_A5IoIOLrTgzCjBfH91wq80i3VlpVZbHeWmYpl-FlFgsJraTvsWnCodPzTceer7IWRfIxww94y22-DB-flIhgNe7I1=w408-h544-k-no"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://avalosroofing.com",
  "name": "Avalos Roofing",
  "description": "Family-owned roofing company in Visalia, CA. 24/7 availability, full replacements in 3 days with before/after photo documentation.",
  "telephone": "(559) 287-8302",
  "email": "avalosroofing.jay@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "617 E Oakridge Ct",
    "addressLocality": "Visalia",
    "addressRegion": "CA",
    "addressCountry": "US",
  },
  "areaServed": [
    { "@type": "City", "name": "Visalia, CA" },
    { "@type": "Place", "name": "Fresno Valley, CA" },
    { "@type": "Place", "name": "Central California" },
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "12",
    "bestRating": "5",
  },
  "openingHours": "Mo-Su 00:00-24:00",
  "sameAs": [
    "https://www.facebook.com/avalosroofing",
    "https://www.instagram.com/avalosroofing",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
