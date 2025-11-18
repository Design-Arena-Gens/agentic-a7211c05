import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "World Clock Hub",
  description: "Manage meetings and keep track of time across the globe with an integrated world clock dashboard.",
  metadataBase: new URL("https://agentic-a7211c05.vercel.app"),
  openGraph: {
    title: "World Clock Hub",
    description: "Effortlessly orchestrate schedules across time zones with an integrated world clock dashboard.",
    url: "https://agentic-a7211c05.vercel.app",
    siteName: "World Clock Hub",
    images: [
      {
        url: "https://agentic-a7211c05.vercel.app/og-image.svg",
        width: 1200,
        height: 630,
        alt: "World Clock Hub"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "World Clock Hub",
    description: "Effortlessly orchestrate schedules across time zones with an integrated world clock dashboard.",
    creator: "@agentic_builder",
    images: ["https://agentic-a7211c05.vercel.app/og-image.svg"]
  }
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
