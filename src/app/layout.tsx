import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://akjawishlist.pages.dev"
  ),
  title: "THE WISHLIST — Birthday & New Year Edition | by Akjemal",
  description:
    "A personal collection of little wishes — Birthday & New Year Edition by Akjemal.",
  openGraph: {
    title: "THE WISHLIST — Birthday & New Year Edition",
    description: "Little things that make life beautiful. By Akjemal.",
    type: "website",
    images: [
      {
        url: "/images/swarovski/swan-necklace.jpg",
        width: 1200,
        height: 1200,
        alt: "The Wishlist by Akjemal — Swarovski Swan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "THE WISHLIST — Birthday & New Year Edition",
    description: "Little things that make life beautiful. By Akjemal.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#090909] text-[#F2ECEB] antialiased">
        {children}
      </body>
    </html>
  );
}
