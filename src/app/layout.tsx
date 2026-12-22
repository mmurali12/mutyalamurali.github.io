import type { Metadata, Viewport } from "next";
import { assetPath } from "@/lib/paths";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const socialImage = new URL(assetPath("/images/og-card.png"), siteUrl).toString();
const title = "MUTYALA MURALI — Senior DevSecOps Engineer";
const description =
  "Portfolio of Mutyala Murali, a DevSecOps and application security professional exploring cloud-native security, trustworthy AI, and secure software delivery.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Mutyala Murali",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Mutyala Murali — Senior DevSecOps Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1120",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-canvas text-ivory">
        {children}
      </body>
    </html>
  );
}
