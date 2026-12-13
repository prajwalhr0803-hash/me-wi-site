import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-serif/400.css";
import "@fontsource/ibm-plex-serif/600.css";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "Prajwal H Rao | Software Engineer",
  description:
    "Software engineer in Bengaluru building thoughtful interfaces, backend services, cloud tooling, and practical AI agents.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-theme="portfolio" lang="en">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
