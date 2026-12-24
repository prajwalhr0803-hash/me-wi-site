import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { SmoothScroll } from "@/components/SmoothScroll/SmoothScroll";
import { RevealObserver } from "@/components/RevealObserver/RevealObserver";
import { StatusRail } from "@/components/StatusRail/StatusRail";
import { LoadingScreen } from "@/components/LoadingScreen/LoadingScreen";

export const metadata: Metadata = {
  title: "Prajwal H Rao | Full-Stack Developer",
  description:
    "Full-stack developer in Bengaluru: React and TypeScript interfaces, Node, Express and Flask services, AWS, system design, and practical AI agents.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <LoadingScreen />
        {children}
        <StatusRail />
        <SmoothScroll />
        <RevealObserver />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
